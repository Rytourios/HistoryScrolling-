/**
 * Builds feed/news.json: pulls recent headlines from trusted RSS feeds,
 * asks Claude to pick the important and interesting ones and explain them
 * in plain language, then writes the result for the app to download.
 *
 * Run: ANTHROPIC_API_KEY=... npm run build-feed
 * Without a key, it writes a feed of the raw headlines instead.
 */
import Anthropic from '@anthropic-ai/sdk';
import { betaZodOutputFormat } from '@anthropic-ai/sdk/helpers/beta/zod';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { z } from 'zod';
import { fetchHeadlines, type Headline } from './rss.ts';

const here = path.dirname(fileURLToPath(import.meta.url));
const OUT_FILE = path.resolve(here, '../../feed/news.json');
const MODEL = process.env.FEED_MODEL ?? 'claude-opus-5-5';

const StorySchema = z.object({
  category: z.enum(['conflict', 'politics', 'fun']),
  headline: z.string().describe('Short, plain headline, max ~70 characters.'),
  simple: z
    .string()
    .describe('What happened, in 2-3 short sentences a 13-year-old would understand.'),
  background: z
    .string()
    .describe('Why this is happening: the backstory in 2-3 short sentences.'),
  whyItMatters: z.string().describe('One or two sentences on why it matters to ordinary people.'),
  talkingPoint: z
    .string()
    .describe('An open question that would start a good conversation about this story.'),
  sourceIds: z
    .array(z.number().int())
    .describe('The [id] numbers of the headlines this story is based on.'),
});

const FeedSchema = z.object({ stories: z.array(StorySchema) });

export type Story = Omit<z.infer<typeof StorySchema>, 'sourceIds' | 'category'> & {
  /** 'world' is only used for raw headlines when no API key is set. */
  category: z.infer<typeof StorySchema>['category'] | 'world';
  id: string;
  sources: { name: string; url: string }[];
  publishedAt: string;
};

const SYSTEM = `You write the news section of a mobile app that explains world events to curious teenagers and adults who don't follow the news closely.

You get a numbered list of recent headlines from news outlets. From them, choose about 12 stories:
- about 5 "conflict" stories: wars, armed conflicts, ceasefires, major security crises;
- about 4 "politics" stories: elections, major government decisions, big diplomatic moments;
- about 3 "fun" stories: surprising, uplifting or weird news, discoveries, records, animals, space, science.

Pick what matters most globally, not only what is most recent. When several headlines cover the same event, combine them into one story and list all their ids.

Writing rules:
- Plain, friendly language. Short sentences. Explain any term a teenager might not know (e.g. "sanctions", "coalition").
- Be neutral and fair. Do not take sides, use loaded words, or give opinions. Where sides disagree, say what each side says.
- Facts about what just happened must come from the headlines and summaries given. For background, only use well-established facts; if you aren't sure about a detail (a number, a date, a name), leave it out rather than guess.
- No graphic detail. Mention deaths and suffering honestly but without gore.
- The talking point should invite thinking ("Should...?", "Why do you think...?"), not test knowledge.`;

export async function summarize(headlines: Headline[]): Promise<Story[]> {
  const client = new Anthropic();
  const list = headlines
    .map((h, i) => `[${i}] (${h.source}, ${h.publishedAt.slice(0, 10)}) ${h.title}\n${h.summary}`)
    .join('\n\n');

  const response = await client.beta.messages.parse({
    model: MODEL,
    max_tokens: 16000,
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default',
    output_config: { effort: 'medium', format: betaZodOutputFormat(FeedSchema) },
    system: SYSTEM,
    messages: [{ role: 'user', content: `Today is ${new Date().toISOString().slice(0, 10)}.\n\nHeadlines:\n\n${list}` }],
  });

  if (response.stop_reason === 'refusal') {
    throw new Error(`Model declined: ${JSON.stringify(response.stop_details)}`);
  }
  if (response.stop_reason === 'max_tokens') {
    throw new Error('Response was cut off (max_tokens).');
  }
  const parsed = response.parsed_output;
  if (!parsed) throw new Error('Could not parse the model output.');

  console.log(
    `Used ${response.model}: ${response.usage.input_tokens} in / ${response.usage.output_tokens} out tokens`,
  );

  return parsed.stories.flatMap((s, i) => {
    // Only keep sources that really were in the list we sent.
    const used = s.sourceIds.map((id) => headlines[id]).filter((h): h is Headline => !!h);
    if (used.length === 0) return [];
    const { sourceIds: _ignored, ...rest } = s;
    return [
      {
        ...rest,
        id: `${new Date().toISOString().slice(0, 10)}-${slug(s.headline) || i}`,
        sources: dedupeSources(used),
        publishedAt: used.map((h) => h.publishedAt).sort().at(-1)!,
      },
    ];
  });
}

function slug(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50);
}

function dedupeSources(items: Headline[]) {
  const seen = new Set<string>();
  return items
    .filter((h) => (seen.has(h.source) ? false : (seen.add(h.source), true)))
    .map((h) => ({ name: h.source, url: h.link }));
}

/** Fallback when no API key is set: show headlines as they are. */
function rawStories(headlines: Headline[]): Story[] {
  return headlines.slice(0, 15).map((h, i) => ({
    id: `raw-${i}`,
    category: 'world',
    headline: h.title,
    simple: h.summary,
    background: '',
    whyItMatters: '',
    talkingPoint: '',
    sources: [{ name: h.source, url: h.link }],
    publishedAt: h.publishedAt,
  }));
}

async function main() {
  const headlines = await fetchHeadlines();
  console.log(`Fetched ${headlines.length} recent headlines`);
  if (headlines.length === 0) throw new Error('No headlines fetched; keeping the old feed.');

  const stories = process.env.ANTHROPIC_API_KEY ? await summarize(headlines) : rawStories(headlines);
  if (stories.length === 0) throw new Error('No stories produced; keeping the old feed.');

  await mkdir(path.dirname(OUT_FILE), { recursive: true });
  await writeFile(
    OUT_FILE,
    JSON.stringify({ generatedAt: new Date().toISOString(), stories }, null, 2) + '\n',
  );
  console.log(`Wrote ${stories.length} stories to ${OUT_FILE}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}

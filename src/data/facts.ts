export type Era =
  | 'Ancient'
  | 'Medieval'
  | 'Renaissance'
  | 'Early Modern'
  | 'Modern'
  | 'Contemporary';

export const ERAS: Era[] = [
  'Ancient',
  'Medieval',
  'Renaissance',
  'Early Modern',
  'Modern',
  'Contemporary',
];

export const ERA_COLORS: Record<Era, string> = {
  Ancient: '#8C5A2B',
  Medieval: '#4B3F72',
  Renaissance: '#7A2E3A',
  'Early Modern': '#2E5E4E',
  Modern: '#264D73',
  Contemporary: '#3A3A3A',
};

export type HistoryFact = {
  id: string;
  era: Era;
  year: string;
  title: string;
  body: string;
  /** Longer explanation shown when you tap "Explain more". */
  more?: string;
  /** A question to start a conversation. */
  talkingPoint?: string;
  /** Wikipedia article title, used for "Read more". */
  wiki: string;
};

export const FACTS: HistoryFact[] = [
  // Ancient
  {
    id: 'pyramid-giza',
    era: 'Ancient',
    year: 'c. 2560 BC',
    title: 'The Great Pyramid rises',
    body: 'Built for the pharaoh Khufu, the Great Pyramid of Giza was the tallest human-made structure on Earth for more than 3,800 years.',
    wiki: 'Great_Pyramid_of_Giza',
  },
  {
    id: 'hammurabi',
    era: 'Ancient',
    year: 'c. 1754 BC',
    title: 'The Code of Hammurabi',
    body: 'The Babylonian king Hammurabi had 282 laws carved onto a basalt stele, including the famous principle of "an eye for an eye."',
    wiki: 'Code_of_Hammurabi',
  },
  {
    id: 'first-olympics',
    era: 'Ancient',
    year: '776 BC',
    title: 'The first recorded Olympics',
    body: 'The earliest recorded Olympic Games at Olympia had a single event: a footrace about 192 meters long, called the stadion.',
    wiki: 'Ancient_Olympic_Games',
  },
  {
    id: 'marathon',
    era: 'Ancient',
    year: '490 BC',
    title: 'The Battle of Marathon',
    body: 'An outnumbered Athenian army defeated a Persian invasion force. Legend says a messenger ran to Athens with the news, inspiring the modern marathon.',
    wiki: 'Battle_of_Marathon',
  },
  {
    id: 'alexander',
    era: 'Ancient',
    year: '323 BC',
    title: 'Alexander the Great dies at 32',
    body: 'In just over a decade, Alexander built an empire stretching from Greece to northwestern India. He died in Babylon, and his empire soon split apart.',
    wiki: 'Alexander_the_Great',
  },
  {
    id: 'great-wall',
    era: 'Ancient',
    year: '221 BC',
    title: 'China is unified',
    body: 'Qin Shi Huang became the first emperor of a unified China, standardized writing and coins, and linked earlier walls into an early Great Wall.',
    wiki: 'Qin_Shi_Huang',
  },
  {
    id: 'caesar',
    era: 'Ancient',
    year: '44 BC',
    title: 'The Ides of March',
    body: 'Julius Caesar was stabbed to death by a group of Roman senators on March 15. His death led to the end of the Roman Republic.',
    wiki: 'Assassination_of_Julius_Caesar',
  },
  {
    id: 'vesuvius',
    era: 'Ancient',
    year: 'AD 79',
    title: 'Vesuvius buries Pompeii',
    body: 'The eruption of Mount Vesuvius covered Pompeii in ash, preserving the Roman city in remarkable detail until it was excavated centuries later.',
    wiki: 'Pompeii',
  },
  {
    id: 'fall-rome',
    era: 'Ancient',
    year: 'AD 476',
    title: 'The last Western Roman emperor',
    body: 'The Germanic leader Odoacer deposed the young emperor Romulus Augustulus, a date often used to mark the fall of the Western Roman Empire.',
    wiki: 'Fall_of_the_Western_Roman_Empire',
  },

  // Medieval
  {
    id: 'hagia-sophia',
    era: 'Medieval',
    year: 'AD 537',
    title: 'Hagia Sophia is completed',
    body: 'Built in Constantinople under Emperor Justinian I, its enormous dome made it one of the largest buildings in the world for nearly a thousand years.',
    wiki: 'Hagia_Sophia',
  },
  {
    id: 'charlemagne',
    era: 'Medieval',
    year: 'AD 800',
    title: 'Charlemagne is crowned',
    body: 'On Christmas Day, Pope Leo III crowned the Frankish king Charlemagne as emperor of the Romans in Rome.',
    wiki: 'Charlemagne',
  },
  {
    id: 'vikings-america',
    era: 'Medieval',
    year: 'c. 1000',
    title: 'Vikings reach North America',
    body: 'Norse explorer Leif Erikson reached a land he called Vinland. A Norse site found at L\'Anse aux Meadows in Newfoundland confirms they were there.',
    wiki: "L'Anse_aux_Meadows",
  },
  {
    id: 'hastings',
    era: 'Medieval',
    year: '1066',
    title: 'The Battle of Hastings',
    body: 'William, Duke of Normandy, defeated King Harold II and became King of England, changing its language, laws and ruling class.',
    wiki: 'Battle_of_Hastings',
  },
  {
    id: 'magna-carta',
    era: 'Medieval',
    year: '1215',
    title: 'Magna Carta is sealed',
    body: 'English barons forced King John to accept a charter limiting royal power, an early milestone for the idea that rulers are subject to law.',
    wiki: 'Magna_Carta',
  },
  {
    id: 'mongols',
    era: 'Medieval',
    year: '1206',
    title: 'Genghis Khan unites the Mongols',
    body: 'Temüjin was proclaimed Genghis Khan. His successors built the largest contiguous land empire in history.',
    wiki: 'Genghis_Khan',
  },
  {
    id: 'mansa-musa',
    era: 'Medieval',
    year: '1324',
    title: 'Mansa Musa\'s pilgrimage',
    body: 'The ruler of the Mali Empire traveled to Mecca with so much gold that his spending in Cairo is said to have lowered the value of gold there for years.',
    wiki: 'Mansa_Musa',
  },
  {
    id: 'black-death',
    era: 'Medieval',
    year: '1347',
    title: 'The Black Death reaches Europe',
    body: 'Over the next few years, the plague killed an estimated one-third or more of Europe\'s population.',
    wiki: 'Black_Death',
  },
  {
    id: 'constantinople',
    era: 'Medieval',
    year: '1453',
    title: 'The fall of Constantinople',
    body: 'The Ottoman sultan Mehmed II captured the city, ending the Byzantine Empire after more than a thousand years.',
    wiki: 'Fall_of_Constantinople',
  },

  // Renaissance
  {
    id: 'gutenberg',
    era: 'Renaissance',
    year: 'c. 1455',
    title: 'The Gutenberg Bible',
    body: 'Johannes Gutenberg\'s movable-type printing press produced the first major printed book in Europe, making books far cheaper to produce.',
    wiki: 'Gutenberg_Bible',
  },
  {
    id: 'columbus',
    era: 'Renaissance',
    year: '1492',
    title: 'Columbus crosses the Atlantic',
    body: 'Sailing for Spain, Christopher Columbus landed in the Bahamas, beginning lasting contact between Europe and the Americas.',
    wiki: 'Voyages_of_Christopher_Columbus',
  },
  {
    id: 'mona-lisa',
    era: 'Renaissance',
    year: 'c. 1503',
    title: 'Leonardo begins the Mona Lisa',
    body: 'Leonardo da Vinci kept working on the portrait for years. It was stolen from the Louvre in 1911 and recovered two years later.',
    wiki: 'Mona_Lisa',
  },
  {
    id: 'sistine',
    era: 'Renaissance',
    year: '1512',
    title: 'The Sistine Chapel ceiling',
    body: 'Michelangelo finished painting the ceiling after about four years of work, mostly standing on scaffolding rather than lying on his back.',
    wiki: 'Sistine_Chapel_ceiling',
  },
  {
    id: 'luther',
    era: 'Renaissance',
    year: '1517',
    title: 'Luther\'s Ninety-five Theses',
    body: 'Martin Luther\'s challenge to the sale of indulgences sparked the Protestant Reformation and split Western Christianity.',
    wiki: 'Ninety-five_Theses',
  },
  {
    id: 'magellan',
    era: 'Renaissance',
    year: '1522',
    title: 'First voyage around the world',
    body: 'Of the roughly 270 men who set out with Magellan in 1519, only 18 returned to Spain on one ship. Magellan himself was killed in the Philippines.',
    wiki: 'Magellan_expedition',
  },
  {
    id: 'copernicus',
    era: 'Renaissance',
    year: '1543',
    title: 'The Sun moves to the center',
    body: 'Nicolaus Copernicus published his model placing the Sun, not the Earth, at the center of the known universe.',
    wiki: 'De_revolutionibus_orbium_coelestium',
  },

  // Early Modern
  {
    id: 'armada',
    era: 'Early Modern',
    year: '1588',
    title: 'The Spanish Armada fails',
    body: 'Spain\'s great fleet sailed to invade England but was defeated in battle and then wrecked by storms as it fled around Scotland and Ireland.',
    wiki: 'Spanish_Armada',
  },
  {
    id: 'galileo',
    era: 'Early Modern',
    year: '1610',
    title: 'Galileo finds Jupiter\'s moons',
    body: 'Using a telescope he improved himself, Galileo discovered four moons orbiting Jupiter, evidence that not everything circles the Earth.',
    wiki: 'Galilean_moons',
  },
  {
    id: 'taj-mahal',
    era: 'Early Modern',
    year: '1632',
    title: 'Work begins on the Taj Mahal',
    body: 'The Mughal emperor Shah Jahan built it in Agra as a tomb for his wife Mumtaz Mahal. The main mausoleum took over a decade to finish.',
    wiki: 'Taj_Mahal',
  },
  {
    id: 'newton',
    era: 'Early Modern',
    year: '1687',
    title: 'Newton\'s Principia',
    body: 'Isaac Newton published his laws of motion and universal gravitation, laying the foundations of classical physics.',
    wiki: 'Philosophiæ_Naturalis_Principia_Mathematica',
  },
  {
    id: 'declaration',
    era: 'Early Modern',
    year: '1776',
    title: 'American independence',
    body: 'On July 4, the Continental Congress adopted the Declaration of Independence, mostly drafted by Thomas Jefferson.',
    wiki: 'United_States_Declaration_of_Independence',
  },
  {
    id: 'bastille',
    era: 'Early Modern',
    year: '1789',
    title: 'Storming of the Bastille',
    body: 'Parisian crowds stormed the royal fortress on July 14, a turning point of the French Revolution. The day is now France\'s national holiday.',
    wiki: 'Storming_of_the_Bastille',
  },
  {
    id: 'haiti',
    era: 'Early Modern',
    year: '1804',
    title: 'Haiti declares independence',
    body: 'After a revolution led by formerly enslaved people, Haiti became the first independent nation in Latin America and the Caribbean.',
    wiki: 'Haitian_Revolution',
  },
  {
    id: 'waterloo',
    era: 'Early Modern',
    year: '1815',
    title: 'Napoleon\'s Waterloo',
    body: 'British and Prussian armies defeated Napoleon in present-day Belgium, ending his rule. He was exiled to the remote island of Saint Helena.',
    wiki: 'Battle_of_Waterloo',
  },

  // Modern
  {
    id: 'darwin',
    era: 'Modern',
    year: '1859',
    title: 'On the Origin of Species',
    body: 'Charles Darwin published his theory of evolution by natural selection. The first printing sold out quickly.',
    wiki: 'On_the_Origin_of_Species',
  },
  {
    id: 'emancipation',
    era: 'Modern',
    year: '1863',
    title: 'The Emancipation Proclamation',
    body: 'President Abraham Lincoln declared enslaved people in Confederate-held states to be free. The 13th Amendment abolished slavery nationwide in 1865.',
    wiki: 'Emancipation_Proclamation',
  },
  {
    id: 'telephone',
    era: 'Modern',
    year: '1876',
    title: 'The telephone is patented',
    body: 'Alexander Graham Bell received a patent for the telephone and soon made the famous call: "Mr. Watson, come here, I want to see you."',
    wiki: 'Invention_of_the_telephone',
  },
  {
    id: 'wright',
    era: 'Modern',
    year: '1903',
    title: 'First powered flight',
    body: 'At Kitty Hawk, North Carolina, Orville Wright flew the Wright Flyer for 12 seconds, covering about 37 meters.',
    wiki: 'Wright_Flyer',
  },
  {
    id: 'titanic',
    era: 'Modern',
    year: '1912',
    title: 'The Titanic sinks',
    body: 'On its maiden voyage, the "unsinkable" liner struck an iceberg and sank. More than 1,500 people died.',
    wiki: 'Titanic',
  },
  {
    id: 'ww1',
    era: 'Modern',
    year: '1914',
    title: 'World War I begins',
    body: 'The assassination of Archduke Franz Ferdinand in Sarajevo set off a chain of alliances that pulled the great powers into war.',
    wiki: 'World_War_I',
  },
  {
    id: 'penicillin',
    era: 'Modern',
    year: '1928',
    title: 'Penicillin is discovered',
    body: 'Alexander Fleming noticed that mold on a forgotten culture plate had killed the bacteria around it, leading to the first widely used antibiotic.',
    wiki: 'Penicillin',
  },
  {
    id: 'dday',
    era: 'Modern',
    year: '1944',
    title: 'D-Day',
    body: 'On June 6, Allied forces landed on the beaches of Normandy in the largest seaborne invasion in history.',
    wiki: 'Normandy_landings',
  },

  // Contemporary
  {
    id: 'un',
    era: 'Contemporary',
    year: '1945',
    title: 'The United Nations is founded',
    body: 'Fifty-one countries founded the UN after World War II to keep international peace and promote cooperation.',
    wiki: 'United_Nations',
  },
  {
    id: 'sputnik',
    era: 'Contemporary',
    year: '1957',
    title: 'Sputnik 1',
    body: 'The Soviet Union launched the first artificial satellite. Its beeping radio signal could be picked up around the world and kicked off the Space Race.',
    wiki: 'Sputnik_1',
  },
  {
    id: 'dream',
    era: 'Contemporary',
    year: '1963',
    title: '"I Have a Dream"',
    body: 'Martin Luther King Jr. delivered his speech to about 250,000 people at the March on Washington for Jobs and Freedom.',
    wiki: 'I_Have_a_Dream',
  },
  {
    id: 'moon',
    era: 'Contemporary',
    year: '1969',
    title: 'Humans walk on the Moon',
    body: 'Apollo 11 astronauts Neil Armstrong and Buzz Aldrin landed on the Moon while Michael Collins orbited above.',
    wiki: 'Apollo_11',
  },
  {
    id: 'berlin-wall',
    era: 'Contemporary',
    year: '1989',
    title: 'The Berlin Wall falls',
    body: 'On November 9, East Germany opened its border crossings, and crowds began tearing down the wall that had divided Berlin since 1961.',
    wiki: 'Fall_of_the_Berlin_Wall',
  },
  {
    id: 'www',
    era: 'Contemporary',
    year: '1991',
    title: 'The World Wide Web goes public',
    body: 'Tim Berners-Lee, working at CERN, made the World Wide Web available to the public, and the first website went online.',
    wiki: 'World_Wide_Web',
  },
  {
    id: 'mandela',
    era: 'Contemporary',
    year: '1994',
    title: 'Mandela becomes president',
    body: 'After 27 years in prison, Nelson Mandela became South Africa\'s first Black president following the country\'s first fully democratic election.',
    wiki: 'Nelson_Mandela',
  },
  {
    id: 'iphone',
    era: 'Contemporary',
    year: '2007',
    title: 'The smartphone era begins',
    body: 'Apple introduced the iPhone, and the Android-powered HTC Dream followed in 2008. Together they changed how billions of people use the internet.',
    wiki: 'Smartphone',
  },
];

export function wikiUrl(fact: HistoryFact): string {
  return `https://en.wikipedia.org/wiki/${encodeURIComponent(fact.wiki)}`;
}

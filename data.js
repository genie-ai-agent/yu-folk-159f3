// Regions of socialist Yugoslavia (1945–1991) and their folk traditions.
// Facts cross-checked against Wikipedia 'Music of Yugoslavia' and per-republic
// music articles, Spirit of Bosnia, BalkanInsight, Slovenia.si, Expat in Croatia.

export const REGIONS = [
  {
    id: 'serbia',
    name: 'Serbia',
    native: 'Србија',
    capital: 'Belgrade',
    accent: '#C8312B',
    motif: 'kolo',
    blurb: 'Kolo circle dances, brass bands, gusle epics, and the smoky kafana ballad.',
    traditions: [
      { name: 'Kolo', detail: 'Two-beat circle dance with almost no movement above the waist, led by accordion, frula or tamburica. Užičko kolo and Moravac are the most famous regional variants.' },
      { name: 'Izvorna muzika', detail: 'Rural "source" music — drones, asymmetric meters (7/8, 9/8), gajde bagpipes and frula flutes.' },
      { name: 'Starogradska', detail: 'Urban tavern song. Sentimental, accordion-led, the soundtrack of the Belgrade kafana.' },
      { name: 'Truba (brass)', detail: 'Western Serbian brass tradition, codified at the annual Guča festival; rooted in 19th-century military bands.' }
    ],
    instruments: ['Accordion', 'Frula', 'Tamburica', 'Gajde', 'Truba', 'Gusle']
  },
  {
    id: 'croatia',
    name: 'Croatia',
    native: 'Hrvatska',
    capital: 'Zagreb',
    accent: '#1F4E8C',
    motif: 'klapa',
    blurb: 'Three regional sound worlds — Dalmatian klapa harmony, Slavonian tamburica, Istrian scale.',
    traditions: [
      { name: 'Klapa', detail: 'A cappella male (now also female and mixed) ensembles of 4–8 voices from coastal Dalmatia. Top voices in parallel thirds, lower voices in open fifths. UNESCO-listed since 2012.' },
      { name: 'Tamburica', detail: 'Pannonian Slavonia’s string-band tradition. The first sextet is credited to Pajo Kolarić of Osijek in 1847.' },
      { name: 'Istrian scale', detail: 'A distinctive non-tempered six-tone scale from Istria and Kvarner, sung in close two-voice heterophony. Also UNESCO-listed.' },
      { name: 'Ganga', detail: 'Loud, dissonant rural polyphony from the Dinaric hinterland of Dalmatia and Herzegovina.' }
    ],
    instruments: ['Tamburica', 'Lirica', 'Diple', 'Sopele', 'Mih']
  },
  {
    id: 'bosnia',
    name: 'Bosnia & Herzegovina',
    native: 'Bosna i Hercegovina',
    capital: 'Sarajevo',
    accent: '#0E7C66',
    motif: 'sevdah',
    blurb: 'Sevdalinka — Ottoman-tinged urban song of longing — and rural ganga from the highlands.',
    traditions: [
      { name: 'Sevdalinka', detail: 'Ornate, melismatic urban song shaped under Ottoman rule. Modal melodies derived from makam, intimate poetry of love and longing. Inscribed on the UNESCO Intangible Heritage list in 2024.' },
      { name: 'Saz / šargija', detail: 'Long-necked lute that historically accompanied sevdah before accordion and violin took over in the radio era.' },
      { name: 'Ganga', detail: 'Two-part rural shouted polyphony from the Herzegovinian hills, harmonically harsh by design.' },
      { name: 'Radio Sarajevo era', detail: 'After 1945, Radio Sarajevo signed a generation of singers who effectively canonized the sevdalinka repertoire.' }
    ],
    instruments: ['Saz', 'Šargija', 'Accordion', 'Violin', 'Def']
  },
  {
    id: 'macedonia',
    name: 'Macedonia',
    native: 'Македонија',
    capital: 'Skopje',
    accent: '#D98A1F',
    motif: 'oro',
    blurb: 'The most rhythmically intricate corner of Yugoslavia — odd meters, zurla, tapan, and Romani brass.',
    traditions: [
      { name: 'Oro', detail: 'Macedonian line/circle dance, often in jaw-cracking meters: 7/8 (lesnoto), 11/8 (kalajdžisko), 12/8, even 22/8.' },
      { name: 'Čalgija', detail: 'Urban ensemble music of Skopje and Bitola — a Balkan cousin of Ottoman çalgı, on violin, ut, kanun and def.' },
      { name: 'Zurla & tapan', detail: 'Outdoor wedding music: a piercing double-reed shawm paired with a heavy two-headed drum, historically in Romani hands.' },
      { name: 'Romani brass', detail: 'Wedding brass bands from southern Macedonia produced some of Yugoslavia’s most exported sounds.' }
    ],
    instruments: ['Zurla', 'Tapan', 'Kaval', 'Gajda', 'Tambura', 'Ut']
  },
  {
    id: 'slovenia',
    name: 'Slovenia',
    native: 'Slovenija',
    capital: 'Ljubljana',
    accent: '#7A4FB8',
    motif: 'oberkrainer',
    blurb: 'Alpine sound: button-accordion polkas, waltzes, and the Avsenik quintet that conquered German Europe.',
    traditions: [
      { name: 'Narodno-zabavna', detail: 'Slovenia’s popular-folk music — bright polkas in 2/4, lilting waltzes in 3/4, close-harmony singing.' },
      { name: 'Oberkrainer quintet', detail: 'The Avsenik Brothers’ five-piece template — accordion, clarinet, trumpet, guitar, bass — became the export-grade Alpine sound.' },
      { name: 'Frajtonarica style', detail: 'Lojze Slak’s parallel lineage centered the diatonic button accordion with guitar and a vocal quartet.' },
      { name: 'Pevski zbor tradition', detail: 'A deep choral culture going back to 19th-century reading societies, feeding both folk and art music.' }
    ],
    instruments: ['Diatonic accordion', 'Clarinet', 'Trumpet', 'Guitar', 'Bass']
  },
  {
    id: 'montenegro',
    name: 'Montenegro',
    native: 'Црна Гора',
    capital: 'Titograd',
    accent: '#324B5E',
    motif: 'gusle',
    blurb: 'A heroic, mountain-bound tradition built around the gusle and decasyllabic epic verse.',
    traditions: [
      { name: 'Gusle epic', detail: 'A single-string bowed lute held between the knees, accompanying decasyllabic heroic poetry. The instrument and tradition span Montenegro, Serbia, Bosnia and Croatia.' },
      { name: 'Tužbalica', detail: 'Ritual lament — improvised mourning song performed largely by women at funerals.' },
      { name: 'Oro montenegrin', detail: 'A circle-dance form sung a cappella, with no instrumental accompaniment — a striking Dinaric variant.' },
      { name: 'Coastal influence', detail: 'Bay of Kotor towns share repertoire with Dalmatian klapa; the interior keeps the older heroic line.' }
    ],
    instruments: ['Gusle', 'Diple', 'Frula']
  }
];

export const ARTISTS = [
  {
    name: 'Predrag Gojković Cune',
    region: 'serbia',
    years: '1932–2017',
    role: 'Starogradska & narodna singer',
    blurb: 'A baritone of unimaginable warmth. From the 1950s on, his readings of old Belgrade kafana songs and folk standards were the benchmark — there was, as one obituary put it, no kafana in the region without a Cune song in its rotation.'
  },
  {
    name: 'Toma Zdravković',
    region: 'serbia',
    years: '1938–1991',
    role: 'Bohemian songwriter',
    blurb: 'The bard of bruised Yugoslav romanticism. Self-penned songs of drink, exile and lost women, delivered in a hoarse, intimate voice that turned every kafana into his living room.'
  },
  {
    name: 'Lepa Lukić',
    region: 'serbia',
    years: 'b. 1940',
    role: 'Newly-composed folk singer',
    blurb: 'Her 1964 hit "Od izvora dva putića" is often cited as the first proper newly-composed folk song to take Yugoslavia by storm. She effectively launched the era of star folk vocalists on PGP-RTB.'
  },
  {
    name: 'Vice Vukov',
    region: 'croatia',
    years: '1936–2008',
    role: 'Šansona / festival singer',
    blurb: 'A baritone-with-tenor-edge from Šibenik, shaped by Mediterranean bel canto. The most in-demand Yugoslav singer of the early ’60s — until his open Croatian patriotism pushed him out of public life for decades.'
  },
  {
    name: 'Tereza Kesovija',
    region: 'croatia',
    years: 'b. 1938',
    role: 'Chanson & festival diva',
    blurb: 'Trained in flute at the Zagreb Academy, she crossed into French chanson, represented Monaco at Eurovision in 1966, and built a parallel career in Paris while remaining a Dubrovnik icon at home.'
  },
  {
    name: 'Krunoslav "Kićo" Slabinac',
    region: 'croatia',
    years: '1944–2020',
    role: 'Tamburica & pop-folk',
    blurb: 'The voice that pulled Slavonian tamburica music into pop arrangements without sanding off its accents. "Vu plavem trnaci" and "Pjevat ću joj svaku noć" became default wedding repertoire.'
  },
  {
    name: 'Himzo Polovina',
    region: 'bosnia',
    years: '1927–1986',
    role: 'Sevdalinka singer & psychiatrist',
    blurb: 'A Mostar-trained psychiatrist by day, the most respected sevdah interpreter of his generation by night. His readings of "Emina" and "Moj dilbere" are reference recordings — restrained, deeply Ottoman in phrasing.'
  },
  {
    name: 'Safet Isović',
    region: 'bosnia',
    years: '1936–2007',
    role: 'King of sevdah',
    blurb: 'Signed to Radio Sarajevo in 1955. A booming, declamatory voice that took sevdalinka out of the salon and into stadium-scale concert halls without losing its modal core.'
  },
  {
    name: 'Zaim Imamović',
    region: 'bosnia',
    years: '1920–1994',
    role: 'Founding sevdalije',
    blurb: 'Performed on Radio Sarajevo’s very first broadcast day, 10 April 1945. He bridged the older saz-accompanied tradition and the radio-orchestra era that codified the modern sevdah canon.'
  },
  {
    name: 'Aleksandar Sarievski',
    region: 'macedonia',
    years: '1922–2002',
    role: '"Bard of Macedonian song"',
    blurb: 'The single most influential interpreter of 20th-century Macedonian folk song. "Zajdi, zajdi, jasno sonce" — the song most associated with him — became a pan-Balkan standard.'
  },
  {
    name: 'Vaska Ilieva',
    region: 'macedonia',
    years: '1923–2001',
    role: 'Folk vocalist',
    blurb: 'Sarievski’s closest duet partner and a soloist in her own right. Her phrasing in "More sokol pie" and "Tropnaa Mome" set the template for Macedonian female folk singing.'
  },
  {
    name: 'Esma Redžepova',
    region: 'macedonia',
    years: '1943–2016',
    role: '"Queen of the Roma"',
    blurb: 'A Skopje-born Romani singer of titanic range. With her husband Stevo Teodosievski she toured 30+ countries and adopted dozens of orphans; her recordings are the canonical Yugoslav-Romani sound.'
  },
  {
    name: 'Slavko Avsenik',
    region: 'slovenia',
    years: '1929–2015',
    role: 'Composer / accordionist',
    blurb: 'With brother Vilko he wrote over 1,000 songs and invented the Oberkrainer quintet. Their 1954 polka "Na Golici" ("Trompeten-Echo") is reportedly the most-recorded instrumental in the world.'
  },
  {
    name: 'Lojze Slak',
    region: 'slovenia',
    years: '1932–2011',
    role: 'Diatonic-accordion master',
    blurb: 'Founded the Slak Brothers Ensemble in 1959 and the long-running Lojze Slak Ensemble in 1964. The frajtonarica-led counterpart to Avsenik — earthier, closer to the Dolenjska village sound.'
  },
  {
    name: 'Ksenija Cicvarić',
    region: 'montenegro',
    years: '1926–1997',
    role: 'Folk vocalist',
    blurb: 'The defining female voice of Montenegrin folk recording in the radio era. Her interpretations of Bay of Kotor and highland repertoire are the de facto reference.'
  },
  {
    name: 'Božidar Ivanišević',
    region: 'montenegro',
    years: '20th c.',
    role: 'Guslar',
    blurb: 'One of the recorded guslars whose work entered the Folkways and later digital archives — keeping the decasyllabic epic line alive on tape as oral transmission thinned.'
  }
];

export const TIMELINE = [
  { year: '1918', text: 'Kingdom of Serbs, Croats and Slovenes founded — first formal Yugoslav state.' },
  { year: '1929', text: 'Kingdom renamed Yugoslavia. Gramophone industry already pressing folk records in Belgrade and Zagreb.' },
  { year: '1945', text: 'Radio Sarajevo signs on; Zaim Imamović performs on day one. Yugoslav state radio becomes the great folk-music canonizer.' },
  { year: '1952', text: 'Smithsonian Folkways releases "Folk Music of Yugoslavia", the first wide international compilation.' },
  { year: '1954', text: 'Slavko & Vilko Avsenik record "Na Golici". The Oberkrainer sound is born.' },
  { year: '1959', text: 'Lojze Slak forms the Slak Brothers Ensemble; the frajtonarica lineage begins.' },
  { year: '1964', text: 'Lepa Lukić records "Od izvora dva putića" — the breakout newly-composed folk hit.' },
  { year: '1969', text: 'PGP-RTB and Jugoton dominate distribution; the regional folk star system is fully built.' },
  { year: '1991–92', text: 'Yugoslavia dissolves. The shared market collapses; each tradition continues under separate national institutions.' }
];

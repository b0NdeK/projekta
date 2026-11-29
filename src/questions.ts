
export type Language = 'hu' | 'en'

export type Item = {
  hu: string
  en: string
  value: string
  image?: string
}

export type Question = {
  hu: string
  en: string
  direction: 'desc' | 'asc'
  items: Item[]
  note?: string
}

function item(
  hu: string,
  en: string,
  value: string,
  image?: string
): Item {
  return { hu, en, value, image }
}

function question(
  hu: string,
  en: string,
  direction: 'desc' | 'asc',
  items: Item[],
  note?: string
): Question {
  return { hu, en, direction, items, note }
}

function flag(code: string) {
  return `https://flagcdn.com/w160/${code}.png`
}

export const questions: Question[] = [
  question(
    'Melyik kerül többe?',
    'Which costs more?',
    'desc',
    [
      item('Használt Tesla Model 3', 'Used Tesla Model 3', '8 000 000 Ft'),
      item('PlayStation 5', 'PlayStation 5', '220 000 Ft'),
      item('100 mozijegy', '100 cinema tickets', '200 000 Ft'),
      item('0,25 gramm arany', '0.25 grams of gold', '10 000 Ft')
    ],
    'Becsült példaárak / Illustrative prices'
  ),

  question(
    'Ki született régebben?',
    'Who was born earlier?',
    'asc',
    [
      item('Arisztotelész', 'Aristotle', '384 BC'),
      item('Leonardo da Vinci', 'Leonardo da Vinci', '1452'),
      item('Isaac Newton', 'Isaac Newton', '1643'),
      item('Albert Einstein', 'Albert Einstein', '1879')
    ]
  ),

  question(
    'Melyik ország nagyobb?',
    'Which country is larger?',
    'desc',
    [
      item('Oroszország', 'Russia', '17.1 M km²', flag('ru')),
      item('Kanada', 'Canada', '9.98 M km²', flag('ca')),
      item('Brazília', 'Brazil', '8.51 M km²', flag('br')),
      item('Ausztrália', 'Australia', '7.69 M km²', flag('au')),
      item('Magyarország', 'Hungary', '93 030 km²', flag('hu'))
    ]
  ),

  question(
    'Kinek volt nagyobb vagyona 2025-ben?',
    'Who was wealthier in 2025?',
    'desc',
    [
      item('Elon Musk', 'Elon Musk', '$342 billion'),
      item('Mark Zuckerberg', 'Mark Zuckerberg', '$216 billion'),
      item('Jeff Bezos', 'Jeff Bezos', '$215 billion'),
      item('Warren Buffett', 'Warren Buffett', '$154 billion')
    ],
    'Forbes 2025'
  ),

  question(
    'Melyik bolygó nagyobb?',
    'Which planet is larger?',
    'desc',
    [
      item('Jupiter', 'Jupiter', '139 820 km'),
      item('Szaturnusz', 'Saturn', '116 460 km'),
      item('Föld', 'Earth', '12 742 km'),
      item('Mars', 'Mars', '6 779 km'),
      item('Merkúr', 'Mercury', '4 879 km')
    ]
  ),

  question(
    'Melyik játék jelent meg előbb?',
    'Which game was released first?',
    'asc',
    [
      item('Minecraft', 'Minecraft', '2011'),
      item('GTA V', 'GTA V', '2013'),
      item('Fortnite', 'Fortnite', '2017'),
      item('Valorant', 'Valorant', '2020')
    ]
  ),

  question(
    'Melyik állat gyorsabb?',
    'Which animal is faster?',
    'desc',
    [
      item('Gepárd', 'Cheetah', '~110 km/h'),
      item('Oroszlán', 'Lion', '~80 km/h'),
      item('Elefánt', 'Elephant', '~40 km/h'),
      item('Lajhár', 'Sloth', '~0.3 km/h')
    ],
    'Közelítő csúcssebességek / Approximate top speeds'
  ),

  question(
    'Melyik épület magasabb?',
    'Which building is taller?',
    'desc',
    [
      item('Burj Khalifa', 'Burj Khalifa', '828 m'),
      item('Taipei 101', 'Taipei 101', '508 m'),
      item('Eiffel-torony', 'Eiffel Tower', '330 m'),
      item('Big Ben tornya', 'Elizabeth Tower', '96 m')
    ]
  ),

  question(
    'Melyik film jelent meg előbb?',
    'Which film was released first?',
    'asc',
    [
      item('A keresztapa', 'The Godfather', '1972'),
      item('Titanic', 'Titanic', '1997'),
      item('Avatar', 'Avatar', '2009'),
      item('Interstellar', 'Interstellar', '2014'),
      item('Oppenheimer', 'Oppenheimer', '2023')
    ]
  ),

  question(
    'Melyikben van több fehérje?',
    'Which contains more protein?',
    'desc',
    [
      item('Sült csirkemell', 'Cooked chicken breast', '~31 g'),
      item('Főtt tojás', 'Boiled egg', '~13 g'),
      item('Teljes tej', 'Whole milk', '~3.3 g'),
      item('Alma', 'Apple', '~0.3 g')
    ],
    '100 grammra vonatkoztatva / Per 100 grams'
  ),

  question(
    'Melyik esemény történt előbb?',
    'Which event happened first?',
    'asc',
    [
      item('Amerika felfedezése Kolumbusz által', 'Columbus reaches America', '1492'),
      item('Francia forradalom', 'French Revolution', '1789'),
      item('Első világháború kezdete', 'World War I begins', '1914'),
      item('Holdra szállás', 'Moon landing', '1969')
    ]
  ),

  question(
    'Melyik ország nyert több foci-vb-t?',
    'Which country won more World Cups?',
    'desc',
    [
      item('Brazília', 'Brazil', '5', flag('br')),
      item('Németország', 'Germany', '4', flag('de')),
      item('Argentína', 'Argentina', '3', flag('ar')),
      item('Franciaország', 'France', '2', flag('fr')),
      item('Spanyolország', 'Spain', '1', flag('es'))
    ],
    '2022-es világbajnokság után / After the 2022 World Cup'
  ),

  question(
    'Melyik szám nagyobb?',
    'Which number is larger?',
    'desc',
    [
      item('2¹⁰', '2¹⁰', '1024'),
      item('3⁶', '3⁶', '729'),
      item('5⁴', '5⁴', '625'),
      item('10²', '10²', '100')
    ]
  ),

  question(
    'Melyik találmány született előbb?',
    'Which invention came first?',
    'asc',
    [
      item('Nyomdagép', 'Printing press', '~1450'),
      item('Telefon', 'Telephone', '1876'),
      item('Motoros repülőgép', 'Powered airplane', '1903'),
      item('Első iPhone', 'First iPhone', '2007')
    ]
  ),

  question(
    'Melyik anyag sűrűbb?',
    'Which material is denser?',
    'desc',
    [
      item('Arany', 'Gold', '19.3 g/cm³'),
      item('Vas', 'Iron', '7.87 g/cm³'),
      item('Alumínium', 'Aluminium', '2.7 g/cm³'),
      item('Víz', 'Water', '1 g/cm³')
    ]
  ),

  question(
    'Melyik kontinens nagyobb?',
    'Which continent is larger?',
    'desc',
    [
      item('Ázsia', 'Asia', '44.6 M km²'),
      item('Afrika', 'Africa', '30.4 M km²'),
      item('Észak-Amerika', 'North America', '24.7 M km²'),
      item('Dél-Amerika', 'South America', '17.8 M km²'),
      item('Európa', 'Europe', '10.2 M km²')
    ]
  ),

  question(
    'Melyik befektetés ér majd többet?',
    'Which investment ends up worth more?',
    'desc',
    [
      item('1M Ft, évi 10%, 3 év', '1M HUF, 10%, 3 years', '1 331 000 Ft'),
      item('1M Ft, évi 15%, 2 év', '1M HUF, 15%, 2 years', '1 322 500 Ft'),
      item('1M Ft, évi 25%, 1 év', '1M HUF, 25%, 1 year', '1 250 000 Ft')
    ],
    'Kamatos kamat, adó nélkül / Compound interest, excluding tax'
  ),

  question(
    'Melyik programnyelv régebbi?',
    'Which programming language is older?',
    'asc',
    [
      item('C', 'C', '1972'),
      item('Python', 'Python', '1991'),
      item('Java', 'Java', '1995'),
      item('TypeScript', 'TypeScript', '2012')
    ]
  ),

  question(
    'Melyik időtartam hosszabb?',
    'Which duration is longer?',
    'desc',
    [
      item('Egy szökőév', 'A leap year', '366 days'),
      item('50 hét', '50 weeks', '350 days'),
      item('8000 óra', '8000 hours', '333.3 days'),
      item('20 millió másodperc', '20 million seconds', '231.5 days')
    ]
  ),

  question(
    'Melyik ország csatlakozott előbb az EU-hoz?',
    'Which country joined the EU earlier?',
    'asc',
    [
      item('Görögország', 'Greece', '1981', flag('gr')),
      item('Spanyolország', 'Spain', '1986', flag('es')),
      item('Ausztria', 'Austria', '1995', flag('at')),
      item('Magyarország', 'Hungary', '2004', flag('hu')),
      item('Horvátország', 'Croatia', '2013', flag('hr'))
    ]
  ),

  question(
    'Melyik távolság nagyobb?',
    'Which distance is greater?',
    'desc',
    [
      item('Föld–Nap', 'Earth–Sun', '~149 600 000 km'),
      item('Föld–Hold', 'Earth–Moon', '~384 400 km'),
      item('Föld kerülete', 'Earth circumference', '~40 075 km'),
      item('Budapest–London', 'Budapest–London', '~1450 km')
    ]
  ),

  question(
    'Melyik sportágban nagyobb egy csapat?',
    'Which sport has more players on the field?',
    'desc',
    [
      item('Rögbi (union)', 'Rugby union', '15'),
      item('Labdarúgás', 'Football', '11'),
      item('Kézilabda', 'Handball', '7'),
      item('Kosárlabda', 'Basketball', '5')
    ]
  ),

  question(
    'Melyik sorozat indult előbb?',
    'Which TV show premiered earlier?',
    'asc',
    [
      item('Jóbarátok', 'Friends', '1994'),
      item('Breaking Bad', 'Breaking Bad', '2008'),
      item('Trónok harca', 'Game of Thrones', '2011'),
      item('Stranger Things', 'Stranger Things', '2016')
    ]
  ),

  question(
    'Melyik anyagnak magasabb az olvadáspontja?',
    'Which material has a higher melting point?',
    'desc',
    [
      item('Volfrám', 'Tungsten', '3422 °C'),
      item('Vas', 'Iron', '1538 °C'),
      item('Arany', 'Gold', '1064 °C'),
      item('Alumínium', 'Aluminium', '660 °C')
    ]
  ),

  question(
    'Melyik hangszernek van több húrja?',
    'Which instrument has more strings?',
    'desc',
    [
      item('Koncerthárfa', 'Concert harp', '47'),
      item('Klasszikus gitár', 'Classical guitar', '6'),
      item('Hegedű', 'Violin', '4'),
      item('Balalajka', 'Balalaika', '3')
    ]
  ),

  question(
    'Ki született régebben?',
    'Who was born earlier?',
    'asc',
    [
      item('Mátyás király', 'Matthias Corvinus', '1443'),
      item('Petőfi Sándor', 'Sándor Petőfi', '1823'),
      item('Bartók Béla', 'Béla Bartók', '1881'),
      item('Puskás Ferenc', 'Ferenc Puskás', '1927')
    ]
  ),

  question(
    'Melyik nehezebb?',
    'Which weighs more?',
    'desc',
    [
      item('1 liter higany', '1 litre of mercury', '13.5 kg'),
      item('1 liter víz', '1 litre of water', '~1 kg'),
      item('1 liter étolaj', '1 litre of cooking oil', '~0.92 kg'),
      item('1 liter levegő', '1 litre of air', '~1.2 g')
    ]
  ),

  question(
    'Melyik bolygón hosszabb egy év?',
    'Which planet has a longer year?',
    'desc',
    [
      item('Neptunusz', 'Neptune', '165 years'),
      item('Szaturnusz', 'Saturn', '29.5 years'),
      item('Jupiter', 'Jupiter', '11.9 years'),
      item('Föld', 'Earth', '1 year')
    ]
  ),

  question(
    'Melyik geometriai testnek több lapja van?',
    'Which solid has more faces?',
    'desc',
    [
      item('Ikozaéder', 'Icosahedron', '20'),
      item('Dodekaéder', 'Dodecahedron', '12'),
      item('Oktaéder', 'Octahedron', '8'),
      item('Kocka', 'Cube', '6'),
      item('Tetraéder', 'Tetrahedron', '4')
    ]
  ),

  question(
    'Melyik sportverseny hosszabb?',
    'Which race is longer?',
    'desc',
    [
      item('Ironman triatlon', 'Ironman triathlon', '226 km'),
      item('Maraton', 'Marathon', '42.195 km'),
      item('Olimpiai nyíltvízi úszás', 'Olympic open water swim', '10 km'),
      item('1500 méteres síkfutás', '1500 metre run', '1.5 km')
    ]
  ),

  question(
    'Melyik ország területe nagyobb?',
    'Which country has a larger area?',
    'desc',
    [
      item('Németország', 'Germany', '357 600 km²', flag('de')),
      item('Olaszország', 'Italy', '301 300 km²', flag('it')),
      item('Görögország', 'Greece', '131 957 km²', flag('gr')),
      item('Ausztria', 'Austria', '83 879 km²', flag('at'))
    ]
  ),

  question(
    'Melyik könyv jelent meg előbb?',
    'Which book was published first?',
    'asc',
    [
      item('Frankenstein', 'Frankenstein', '1818'),
      item('Drakula', 'Dracula', '1897'),
      item('A hobbit', 'The Hobbit', '1937'),
      item('Harry Potter és a bölcsek köve', 'Harry Potter and the Philosopher’s Stone', '1997')
    ]
  ),

  question(
    'Melyik tartalmaz több vizet?',
    'Which contains more water?',
    'desc',
    [
      item('Olimpiai medence, 2 m mély', 'Olympic pool, 2 m deep', '2 500 000 L'),
      item('10 m³-es tartály', '10 m³ tank', '10 000 L'),
      item('Fürdőkád', 'Bathtub', '~150 L'),
      item('Vödör', 'Bucket', '~10 L')
    ]
  ),

  question(
    'Melyik animációs film régebbi?',
    'Which animated film is older?',
    'asc',
    [
      item('Hófehérke', 'Snow White', '1937'),
      item('Az oroszlánkirály', 'The Lion King', '1994'),
      item('Némó nyomában', 'Finding Nemo', '2003'),
      item('Jégvarázs', 'Frozen', '2013')
    ]
  ),

  question(
    'Melyik sziget nagyobb?',
    'Which island is larger?',
    'desc',
    [
      item('Grönland', 'Greenland', '2 166 086 km²'),
      item('Madagaszkár', 'Madagascar', '587 000 km²'),
      item('Nagy-Britannia', 'Great Britain', '209 000 km²'),
      item('Izland', 'Iceland', '103 000 km²')
    ]
  ),

  question(
    'Melyik építmény készült el előbb?',
    'Which structure was completed first?',
    'asc',
    [
      item('Gízai nagy piramis', 'Great Pyramid of Giza', '~2560 BC'),
      item('Colosseum', 'Colosseum', '80 AD'),
      item('Eiffel-torony', 'Eiffel Tower', '1889'),
      item('Burj Khalifa', 'Burj Khalifa', '2010')
    ]
  )
]

export const explanations: Record<Language, string>[] = [
  {
    hu: 'A használt Tesla több millió forintot érhet, míg 100 darab, egyenként 2000 forintos mozijegy összesen 200 000 forintba kerül. Negyed gramm arany értéke ennél jóval kisebb. Az árak becsült példaértékek.',
    en: 'A used Tesla may cost several million forints, while 100 cinema tickets at 2,000 forints each cost 200,000 forints in total. A quarter gram of gold is worth considerably less. These are illustrative prices.'
  },
  {
    hu: 'Arisztotelész az ókori Görögországban élt. Leonardo da Vinci a reneszánsz, Newton a tudományos forradalom, Einstein pedig a modern fizika meghatározó alakja volt. Arisztotelész és Einstein születése között több mint 2200 év telt el.',
    en: 'Aristotle lived in ancient Greece. Leonardo da Vinci belonged to the Renaissance, Newton to the Scientific Revolution, and Einstein to modern physics. More than 2,200 years separated the births of Aristotle and Einstein.'
  },
  {
    hu: 'Oroszország a világ legnagyobb területű országa. Kanada a második, Brazília az ötödik, Ausztrália pedig a hatodik. Oroszország területe megközelítőleg 184-szer nagyobb Magyarországénál.',
    en: 'Russia is the largest country in the world by area. Canada is second, Brazil fifth, and Australia sixth. Russia is approximately 184 times the size of Hungary.'
  },
  {
    hu: 'A Forbes 2025-ös milliárdoslistája alapján Elon Musk vagyona 342 milliárd dollárra becsülhető. Zuckerberg és Bezos között mindössze egymilliárd dollár volt a különbség. Ezek egy adott időpontra vonatkozó vagyonbecslések, nem készpénzösszegek.',
    en: 'According to the 2025 Forbes billionaires list, Elon Musk had an estimated net worth of $342 billion. Zuckerberg and Bezos were separated by just $1 billion. These are estimates of net worth at a particular time, not cash balances.'
  },
  {
    hu: 'A Jupiter a Naprendszer legnagyobb bolygója. Átmérője közel 11-szerese a Földének. A Merkúr a legkisebb bolygó. Az összehasonlítás az átlagos átmérők alapján történik.',
    en: 'Jupiter is the largest planet in the Solar System. Its diameter is almost eleven times that of Earth. Mercury is the smallest planet. The comparison uses mean diameters.'
  },
  {
    hu: 'A Minecraft teljes verziója 2011-ben jelent meg, bár korai változatai már 2009-ben elérhetők voltak. A GTA V 2013-ban, a Fortnite 2017-ben, a Valorant pedig 2020-ban jelent meg.',
    en: 'Minecraft was officially released in 2011, although early versions were available in 2009. GTA V followed in 2013, Fortnite in 2017, and Valorant in 2020.'
  },
  {
    hu: 'A gepárd rövid távon akár 100 km/h feletti sebességet is elérhet. Az oroszlán ennél lassabb, az elefánt pedig méretéhez képest meglepően gyors. A lajhárok lassú mozgása energiatakarékos életmódjuk része.',
    en: 'Cheetahs can exceed 100 km/h over short distances. Lions are slower, while elephants are surprisingly fast for their size. Sloths move slowly as part of their energy-saving lifestyle.'
  },
  {
    hu: 'A dubaji Burj Khalifa 828 méteres, vagyis több mint két és félszer olyan magas, mint az Eiffel-torony. A megadott magasságok az építmények teljes magasságára vonatkoznak.',
    en: 'Dubai’s Burj Khalifa is 828 metres tall, more than two and a half times the height of the Eiffel Tower. The figures refer to the overall heights of the structures.'
  },
  {
    hu: 'A felsorolt filmek közül A keresztapa jelent meg legkorábban, 1972-ben. A Titanicot és az Avatart James Cameron, az Interstellart és az Oppenheimert Christopher Nolan rendezte.',
    en: 'The Godfather was released first, in 1972. Titanic and Avatar were directed by James Cameron, while Interstellar and Oppenheimer were directed by Christopher Nolan.'
  },
  {
    hu: '100 gramm sült csirkemell körülbelül 31 gramm fehérjét tartalmaz, a főtt tojás 13 grammot, a teljes tej 3,3 grammot, az alma pedig mindössze 0,3 grammot. Az értékek az elkészítéstől és a terméktől függően változhatnak.',
    en: 'Per 100 grams, cooked chicken breast contains about 31 grams of protein, boiled eggs 13 grams, whole milk 3.3 grams and apples only 0.3 grams. Values may vary depending on preparation and product.'
  },
  {
    hu: 'Kolumbusz 1492-ben érte el Amerikát. A francia forradalom 1789-ben, az első világháború 1914-ben kezdődött. Az Apollo–11 küldetés során 1969-ben lépett először ember a Holdra.',
    en: 'Columbus reached the Americas in 1492. The French Revolution began in 1789 and World War I in 1914. Apollo 11 brought the first humans to the Moon’s surface in 1969.'
  },
  {
    hu: 'A 2022-es világbajnokság után Brazília öt, Németország négy, Argentína három, Franciaország kettő, Spanyolország egy világbajnoki címmel rendelkezett. Ez a kérdés a 2022-es állapotot vizsgálja.',
    en: 'After the 2022 World Cup, Brazil had five titles, Germany four, Argentina three, France two and Spain one. This question uses the historical standings after the 2022 tournament.'
  },
  {
    hu: 'Kettő a tizediken 1024, három a hatodikon 729, öt a negyediken 625, tíz a másodikon pedig 100. A nagyobb alap önmagában nem jelent nagyobb eredményt, mert a kitevő is számít.',
    en: 'Two to the tenth power equals 1,024, three to the sixth equals 729, five to the fourth equals 625 and ten squared equals 100. Both the base and the exponent determine the result.'
  },
  {
    hu: 'Gutenberg európai nyomdatechnikája az 1450-es években terjedt el. Bell telefonhoz kapcsolódó szabadalma 1876-os, a Wright fivérek motoros repülése 1903-as, az első iPhone pedig 2007-es.',
    en: 'Gutenberg’s European printing technology emerged around 1450. Bell’s telephone patent dates to 1876, the Wright brothers’ powered flight to 1903, and the first iPhone to 2007.'
  },
  {
    hu: 'Az arany sűrűsége körülbelül 19,3 g/cm³, a vasé 7,87 g/cm³, az alumíniumé 2,7 g/cm³, a vízé pedig 1 g/cm³. Egy liter tömör arany tömege ezért körülbelül 19,3 kilogramm, míg egy liter vízé csak egy kilogramm.',
    en: 'Gold has a density of approximately 19.3 g/cm³, iron 7.87 g/cm³, aluminium 2.7 g/cm³ and water 1 g/cm³. A litre of solid gold therefore weighs about 19.3 kilograms, compared with one kilogram for water.'
  },
  {
    hu: 'Ázsia a legnagyobb kontinens, területe megközelítőleg 44,6 millió négyzetkilométer. Afrika a második. Európa területe Ázsia területének kevesebb mint egynegyede.',
    en: 'Asia is the largest continent, covering approximately 44.6 million square kilometres. Africa is second. Europe covers less than one quarter of Asia’s area.'
  },
  {
    hu: 'Kamatos kamat esetén a korábban megszerzett kamat is tovább kamatozik. Az egymillió forint 10%-os éves hozammal három év alatt 1 331 000 forint lesz, ami meghaladja a másik két lehetőség eredményét.',
    en: 'Compound interest means that previously earned interest also earns interest. One million forints invested at 10% annually grows to 1,331,000 forints after three years, exceeding both other options.'
  },
  {
    hu: 'A C programnyelv az 1970-es évek elején született. A Python 1991-ben, a Java 1995-ben jelent meg. A TypeScriptet 2012-ben mutatta be a Microsoft a JavaScript típusokkal bővített változataként.',
    en: 'C was developed in the early 1970s. Python appeared in 1991 and Java in 1995. Microsoft introduced TypeScript in 2012 as an extension of JavaScript with types.'
  },
  {
    hu: 'Egy szökőév 366 napos. Ötven hét pontosan 350 nap, 8000 óra körülbelül 333,3 nap, húszmillió másodperc pedig megközelítőleg 231,5 nap.',
    en: 'A leap year contains 366 days. Fifty weeks equal exactly 350 days, 8,000 hours equal about 333.3 days, and 20 million seconds equal approximately 231.5 days.'
  },
  {
    hu: 'Görögország 1981-ben, Spanyolország 1986-ban, Ausztria 1995-ben, Magyarország 2004-ben, Horvátország pedig 2013-ban csatlakozott az EU-hoz vagy annak jogelődjéhez.',
    en: 'Greece joined in 1981, Spain in 1986, Austria in 1995, Hungary in 2004 and Croatia in 2013. The dates include membership of the EU’s predecessor communities.'
  },
  {
    hu: 'A Nap átlagosan 149,6 millió kilométerre található a Földtől. A Hold átlagos távolsága 384 400 kilométer. A Föld egyenlítői kerülete körülbelül 40 075 kilométer.',
    en: 'The Sun is approximately 149.6 million kilometres from Earth on average. The Moon’s average distance is 384,400 kilometres. Earth’s equatorial circumference is about 40,075 kilometres.'
  },
  {
    hu: 'A rögbi union változatában 15 játékos alkot egy csapatot a pályán. Labdarúgásban 11, kézilabdában 7, kosárlabdában 5 játékos szerepelhet egyszerre csapatonként.',
    en: 'A rugby union team has 15 players on the field. Football has 11, handball has 7 and basketball has 5 players per team on the playing area.'
  },
  {
    hu: 'A Jóbarátok 1994-ben indult, a Breaking Bad 2008-ban, a Trónok harca 2011-ben. A Stranger Things első évada 2016-ban jelent meg a Netflixen.',
    en: 'Friends premiered in 1994, Breaking Bad in 2008, and Game of Thrones in 2011. The first season of Stranger Things was released on Netflix in 2016.'
  },
  {
    hu: 'A volfrám olvadáspontja 3422 °C, a vasé 1538 °C, az aranyé 1064 °C, az alumíniumé 660 °C. A volfrám rendkívül magas olvadáspontja miatt magas hőmérsékletű alkalmazásokra is alkalmas.',
    en: 'Tungsten melts at 3,422°C, iron at 1,538°C, gold at 1,064°C and aluminium at 660°C. Tungsten’s extremely high melting point makes it suitable for high-temperature applications.'
  },
  {
    hu: 'Egy szabványos koncerthárfának általában 47 húrja van. A klasszikus gitárnak 6, a hegedűnek 4, a hagyományos balalajkának 3 húrja van. Léteznek ettől eltérő hangszerkivitelek is.',
    en: 'A standard concert harp usually has 47 strings. A classical guitar has 6, a violin 4, and a traditional balalaika 3. Alternative versions of these instruments also exist.'
  },
  {
    hu: 'Mátyás király 1443-ban, Petőfi Sándor 1823-ban, Bartók Béla 1881-ben, Puskás Ferenc pedig 1927-ben született. A négy személy a magyar történelem, irodalom, zene és sport meghatározó alakja.',
    en: 'Matthias Corvinus was born in 1443, Sándor Petőfi in 1823, Béla Bartók in 1881, and Ferenc Puskás in 1927. They are major figures in Hungarian history, literature, music and sport.'
  },
  {
    hu: 'Egy liter higany tömege körülbelül 13,5 kilogramm, míg ugyanennyi víz egy kilogramm. Az étolaj kisebb sűrűségű a víznél, ezért úszik a felszínén. Egy liter levegő tömege szobahőmérsékleten és légköri nyomáson körülbelül 1,2 gramm.',
    en: 'A litre of mercury weighs around 13.5 kilograms, compared with one kilogram for water. Cooking oil is less dense than water, which is why it floats. A litre of air weighs about 1.2 grams at room temperature and atmospheric pressure.'
  },
  {
    hu: 'A Naptól távolabbi bolygóknak általában hosszabb a keringési idejük. A Neptunusz körülbelül 165 földi év alatt kerüli meg a Napot, a Szaturnusz 29,5, a Jupiter 11,9 év alatt.',
    en: 'Planets farther from the Sun generally take longer to complete an orbit. Neptune takes around 165 Earth years, Saturn 29.5 years and Jupiter 11.9 years.'
  },
  {
    hu: 'Az ikozaédernek 20 háromszög alakú lapja van. A dodekaéder 12 ötszögből, az oktaéder 8 háromszögből, a kocka 6 négyzetből, a tetraéder 4 háromszögből áll.',
    en: 'An icosahedron has 20 triangular faces. A dodecahedron has 12 pentagonal faces, an octahedron 8 triangular faces, a cube 6 square faces and a tetrahedron 4 triangular faces.'
  },
  {
    hu: 'A teljes Ironman triatlon 3,8 km úszásból, 180 km kerékpározásból és 42,195 km futásból áll. A maraton önmagában 42,195 km. Az olimpiai nyíltvízi úszás 10 km-es versenyszám.',
    en: 'A full Ironman triathlon consists of a 3.8 km swim, a 180 km bike ride and a 42.195 km run. A marathon alone is 42.195 km. Olympic open water swimming covers 10 km.'
  },
  {
    hu: 'Németország területe megközelítőleg 357 600 km², Olaszországé 301 300 km², Görögországé 131 957 km², Ausztriáé pedig 83 879 km². A területadatok forrástól és mérési módszertől függően kis mértékben eltérhetnek.',
    en: 'Germany covers approximately 357,600 km², Italy 301,300 km², Greece 131,957 km² and Austria 83,879 km². Area figures may vary slightly depending on the source and measurement method.'
  },
  {
    hu: 'Mary Shelley Frankenstein című regénye 1818-ban jelent meg. Bram Stoker Drakulája 1897-ben, Tolkien A hobbit című műve 1937-ben, az első Harry Potter-könyv pedig 1997-ben.',
    en: 'Mary Shelley’s Frankenstein was published in 1818, Bram Stoker’s Dracula in 1897, Tolkien’s The Hobbit in 1937, and the first Harry Potter book in 1997.'
  },
  {
    hu: 'Egy 50 × 25 méteres és 2 méter mély medence térfogata 2500 köbméter. Egy köbméter 1000 liter, így a medence 2,5 millió liter vizet tartalmazhat. A kád és a vödör térfogata becsült érték.',
    en: 'A pool measuring 50 by 25 metres with a depth of 2 metres has a volume of 2,500 cubic metres. As one cubic metre equals 1,000 litres, the pool can contain 2.5 million litres. Bathtub and bucket volumes are estimates.'
  },
  {
    hu: 'A Hófehérke és a hét törpe 1937-ben jelent meg. Az oroszlánkirály 1994-es, a Némó nyomában 2003-as, a Jégvarázs pedig 2013-as animációs film.',
    en: 'Snow White and the Seven Dwarfs was released in 1937. The Lion King followed in 1994, Finding Nemo in 2003, and Frozen in 2013.'
  },
  {
    hu: 'Grönland a világ legnagyobb szigete, amennyiben Ausztráliát kontinensként kezeljük. Madagaszkár a negyedik, Nagy-Britannia a kilencedik legnagyobb sziget. Grönland területe körülbelül 21-szerese Izlandénak.',
    en: 'Greenland is the world’s largest island when Australia is classified as a continent. Madagascar is the fourth largest and Great Britain the ninth. Greenland is approximately 21 times the size of Iceland.'
  },
  {
    hu: 'A gízai nagy piramis több mint 4500 éves. A római Colosseumot Kr. u. 80-ban avatták fel. Az Eiffel-torony 1889-ben készült el, a Burj Khalifát 2010-ben nyitották meg.',
    en: 'The Great Pyramid of Giza is more than 4,500 years old. Rome’s Colosseum was inaugurated in AD 80, the Eiffel Tower was completed in 1889, and the Burj Khalifa opened in 2010.'
  }
]

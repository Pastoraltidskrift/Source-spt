/*
 * Data för kalender-overlayen, extraherad ur
 *   "Adell Adventsfastekalendern 2026.docx"
 *   "Adell Fastekalendern 2027.docx"
 *
 * Varje dag: { date: 'ÅÅÅÅ-MM-DD', name?: 'dagens namn', text: ['stycke', ...], angelus?: true }
 * Rader inom ett stycke separeras med \n.
 */
window.SPT_KALENDER_DATA = [
    {
        id: 'advent-2026',
        title: 'Adventsfastekalendern 2026',
        short: 'Adventskalendern',
        author: 'Niklas Adell',
        // Sida där hela kalendern kan laddas ner som PDF. Byt till rätt sida när den finns.
        pdfUrl: 'https://pastoraltidskrift.se/',
        intro: [
            'Till det vanliga normala kristenlivet hör att dagligen be och läsa Bibeln, att söndagligen fira högmässa, att varje dag göra gott mot sina medmänniskor och att i smått som stort ta sitt ansvar att bruka och bevara de gåvor Gud ger oss.',
            'Under tiderna inför jul (advent) och påsk (fastan) kan man, säger beprövad kristen erfarenhet och kyrklig tradition, till det lägga annat, stort eller litet, som kan vara till nytta för det andliga livets tillväxt. Under advent vill det hjälpa oss att begrunda och ta till oss vår Herre Jesus Kristus människoblivande, att han, som ägde Guds gestalt, inte vakade över sin jämlikhet med Gud utan avstod från allt och antog en tjänares gestalt då han blev som en av oss (Filipperbrevet 2:6–7).'
        ],
        days: [
            {date: '2026-11-29', name: 'Första söndagen i advent', text: ['Be Angelus-bönen.'], angelus: true},
            {date: '2026-11-30', text: ['Be Psaltaren 51.']},
            {date: '2026-12-01', text: ['Särskild bön för denna dag:', 'Kom, Kristus, och lys upp det mörker som finns i min själ!']},
            {date: '2026-12-02', text: ['Läs och begrunda Jesu intåg hos Sackaios, Luk 19:1–10.']},
            {date: '2026-12-03', text: ['I ditt dop föddes Kristus-livet i dig.', 'Lägger du dagligen ditt liv i Jesu Kristi händer?']},
            {date: '2026-12-04', text: ['Avstå denna dag från att läsa dagens tidning och att se på TV.']},
            {date: '2026-12-05', text: ['Reservera en rejäl stund för absolut stillhet inför Gud.']},
            {date: '2026-12-06', name: 'Andra söndagen i advent', text: ['Be Angelus-bönen.'], angelus: true},
            {date: '2026-12-07', text: ['Be Psaltaren 46.']},
            {date: '2026-12-08', text: ['Särskild bön för denna dag:', 'Kom, Kristus, och lys upp det mörker som finns i vår kyrka!']},
            {date: '2026-12-09', text: ['Läs och begrunda Davids intåg i Jerusalem, 2 Sam 6:12–15.']},
            {date: '2026-12-10', text: ['I syndaförlåtelsen förnyas ditt dop.', 'Tillhör syndabekännelsen din dagliga bön?']},
            {date: '2026-12-11', text: ['Avstå denna dag från att för nöjes skull vara uppkopplad på nätet.']},
            {date: '2026-12-12', text: ['Sänd en julhälsning till någon du inte hade tänkt att skicka en sådan till.']},
            {date: '2026-12-13', name: 'Tredje söndagen i advent', text: ['Be Angelus-bönen.'], angelus: true},
            {date: '2026-12-14', text: ['Be Psaltaren 147.']},
            {date: '2026-12-15', text: ['Särskild bön för denna dag:', 'Kom, Kristus, och lys upp det mörker som finns i vårt samhälle!']},
            {date: '2026-12-16', text: ['Läs och begrunda helgonens intåg i Jerusalem, psalmboken nr. 172.']},
            {date: '2026-12-17', text: ['I nattvarden tar Jesus synlig gestalt i brödet och vinet.', 'Låter du din kropp vara en helig boning för honom?']},
            {date: '2026-12-18', text: ['Avstå denna dag från att äta kött och att dricka vin.']},
            {date: '2026-12-19', text: ['Ge en extra kollekt till något välgörande ändamål.']},
            {date: '2026-12-20', name: 'Fjärde söndagen i advent', text: ['Be Angelus-bönen.'], angelus: true},
            {date: '2026-12-21', text: ['Be Psaltaren 24.']},
            {date: '2026-12-22', text: ['Särskild bön för denna dag:', 'Kom, Kristus, och lys upp det mörker som finns i vår värld!']},
            {date: '2026-12-23', text: ['Läs och begrunda Jesu gråt vid intåget i Jerusalem, Luk 19:37–42.']},
            {date: '2026-12-24', text: ['I nådemedlen, bönen, Bibeln och sakramenten, kommer Gud till oss konkret och ”tar gestalt” i orden vi läser och hör, i brödet och vinet, i dopets vatten och i prästens förlåtelseord och välsignelse.', 'Lever du i och av dessa Guds nådemedel?']}
        ]
    },
    {
        id: 'fasta-2027',
        title: 'Fastekalendern 2027',
        short: 'Fastekalendern',
        author: 'Niklas Adell',
        // Sida där hela kalendern kan laddas ner som PDF. Byt till rätt sida när den finns.
        pdfUrl: 'https://pastoraltidskrift.se/',
        intro: [
            'Till det vanliga normala kristenlivet hör att dagligen be och läsa Bibeln, att söndagligen fira högmässa, att varje dag göra gott mot sina medmänniskor och att i smått som stort ta sitt ansvar att bruka och bevara de gåvor Gud ger oss.',
            'Under fastan, de 40 vardagarna från och med Askonsdagen till och med Påskafton, kan man, säger beprövad kristen erfarenhet, till det lägga annat, stort eller litet, som kan vara till nytta för det andliga livets tillväxt, särskilt sådant som kan hjälpa oss att begrunda och ta till oss vår Herres Jesu Kristi lidandes väg till korset och uppståndelsen. Vad man gör är individuellt – och alltid frivilligt.',
            'Här finns några förslag. Söndagarna – vår Herres uppståndelses dag – ingår inte i fastedagarna.'
        ],
        days: [
            {date: '2027-02-07', name: 'Fastlagssöndagen', text: []},
            {date: '2027-02-08', name: 'Fläskmåndagen', text: []},
            {date: '2027-02-09', name: 'Fettisdagen', text: []},
            {date: '2027-02-10', name: 'Askonsdagen', text: ['Be Psaltaren 51.']},
            {date: '2027-02-11', text: ['Fundera:', 'Är jag rimligt noga med att se och bekänna mina synder?']},
            {date: '2027-02-12', text: ['Avstå denna dag från att äta kött och dricka vin.']},
            {date: '2027-02-13', text: ['Gå igenom din förbönslista, stryk, lägg till, justera.']},
            {date: '2027-02-14', name: 'Första söndagen i fastan', text: []},
            {date: '2027-02-15', text: ['Be extra om självbehärskning – så att du inte fullt så ofta faller offer för din vrede.']},
            {date: '2027-02-16', text: ['Hur ber du morgonbön? – granska och, vid behov, justera.']},
            {date: '2027-02-17', text: ['Be Psaltaren 18:2–20.']},
            {date: '2027-02-18', text: ['Fundera:', 'Finns det ouppklarade synder som jag bör reda ut – och bekänna?']},
            {date: '2027-02-19', text: ['Avstå denna dag från att äta bakverk och godis.']},
            {date: '2027-02-20', text: ['Tänk igenom ordningen för din begravning – anteckna och spara.']},
            {date: '2027-02-21', name: 'Andra söndagen i fastan', text: []},
            {date: '2027-02-22', text: ['Be extra om blygsamhet – så att du inte fullt så ofta inbillar dig att du är förmer än andra.']},
            {date: '2027-02-23', text: ['Hur ber du aftonbön? – granska och, vid behov, justera.']},
            {date: '2027-02-24', text: ['Be Psaltaren 103.']},
            {date: '2027-02-25', text: ['Fundera:', 'Finns det någon som jag har något outrett eller otalt med och som jag kan försonas med?']},
            {date: '2027-02-26', text: ['Avstå denna dag från att se på TV (motsvarande).']},
            {date: '2027-02-27', text: ['Be en extra bön om Andens ledning för din hemförsamling, alltså där du firar högmässa.']},
            {date: '2027-02-28', name: 'Tredje söndagen i fastan', text: []},
            {date: '2027-03-01', text: ['Be extra om saktmod – så att du inte fullt så ofta sårar andra människor.']},
            {date: '2027-03-02', text: ['Hur ser ditt dagliga Bibelläsande ut? – granska och, vid behov, justera.']},
            {date: '2027-03-03', text: ['Be Psaltaren 66.']},
            {date: '2027-03-04', text: ['Fundera:', 'Finns det något som jag är engagerad i som jag bör lämna?']},
            {date: '2027-03-05', text: ['Avstå denna dag från att för nöjes skull vara uppkopplad mot nätet.']},
            {date: '2027-03-06', text: ['Ge/sänd en extra pengagåva till någon (organisation) som behöver det.']},
            {date: '2027-03-07', name: 'Midfastosöndagen', text: []},
            {date: '2027-03-08', text: ['Be extra om ödmjukhet – så att du övar dig i att vara trogen och att inte gå dina egna vägar.']},
            {date: '2027-03-09', text: ['Hur är det med ditt regelbundna gudstjänstfirande? – granska och, vid behov, justera.']},
            {date: '2027-03-10', text: ['Be Psaltaren 88.']},
            {date: '2027-03-11', text: ['Fundera:', 'Finns det något som jag bör engagera mig i?']},
            {date: '2027-03-12', text: ['Avstå denna dag från att läsa dagens tidning (motsvarande).']},
            {date: '2027-03-13', text: ['Upprätta eller justera din lista för regelbundet givande/kollekt.']},
            {date: '2027-03-14', name: 'Jungfru Marie bebådelsedag', text: []},
            {date: '2027-03-15', text: ['Be extra om kyskhet – ty din kropp är ett tempel åt den Helige Ande.']},
            {date: '2027-03-16', text: ['Hur sköter du din egen själavård? – granska och, vid behov, justera.']},
            {date: '2027-03-17', text: ['Be Psaltaren 77.']},
            {date: '2027-03-18', text: ['Fundera:', 'Finns det någon vana som jag bör upphöra med?']},
            {date: '2027-03-19', text: ['Avstå denna dag från all form av idrott och fysisk träning.']},
            {date: '2027-03-20', text: ['Ring ett extra telefonsamtal till någon av dina närmaste.']},
            {date: '2027-03-21', name: 'Palmsöndagen', text: []},
            {date: '2027-03-22', text: ['Be extra om måttlighet – så att du rätt brukar de begär Gud har gett och ger dig.']},
            {date: '2027-03-23', text: ['Hur övar du din stillhet inför Gud, din lyhördhet och förtröstan – granska och, vid behov, justera.']},
            {date: '2027-03-24', name: 'Dymmelonsdagen', text: ['Be Psaltaren 22.']},
            {date: '2027-03-25', name: 'Skärtorsdagen', text: ['Fundera:', 'Älskar jag Gud med hela mitt hjärta och med hela min själ och med hela mitt förstånd?']},
            {date: '2027-03-26', name: 'Långfredagen', text: ['Avstå denna dag från att äta kött och godsaker och från att se på nyheter och annan TV.']},
            {date: '2027-03-27', name: 'Påskafton', text: ['Var stilla i tyst bön och tystnad inför Gud i åtminstone en halvtimme.']}
        ]
    }
];

window.SPT_KALENDER_ANGELUS = {
    title: 'Angelus-bönen',
    text: [
        'Herrens ängel kom med bud till Maria,\noch hon blev havande av den Helige Ande.',
        'Se, jag är Herrens tjänarinna.\nMå det ske med mig som du har sagt.',
        'Ordet blev kött och tog sin boning ibland oss.',
        'Var hälsad, Maria, full av nåd, Herren är med dig. Välsignad är du bland kvinnor och välsignad är din livsfrukt, Jesus.'
    ]
};

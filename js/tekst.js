// Tekstovi: engleski prevod, pitanja i pravni tekstovi. Srpski naslovi su u index.html.
const EN = {
 "skip": "Skip to the calculator",
 "nCalc": "Calculator",
 "nRates": "Rate list",
 "nServ": "Services",
 "nWay": "Find us",
 "nFaq": "Questions",
 "h1": "Exchange money with people you trust.",
 "lead": "Bulevar Kralja Aleksandra 297, by Cvetkova pijaca market. No commission, since 2008.",
 "cta": "Work out your amount",
 "map": "Open the map",
 "bCur": "Currency",
 "bBuy": "We buy",
 "bSell": "We sell",
 "give": "You give",
 "get": "You get",
 "cTitle": "What do you get?",
 "mSell": "Foreign cash to dinars",
 "mBuy": "Buy foreign cash",
 "cNote": "The amount is a guide, worked out at the NBS middle rate. You get the exact amount at the counter.",
 "rTitle": "Rate list",
 "rSub": "The official middle rate of the National Bank of Serbia, for guidance. Tap a currency to work out your amount.",
 "s1h": "Cash in about two minutes",
 "s1p": "Bring euros, dollars, francs or pounds and leave with dinars. It works the other way round too. No ID is needed for exchanges up to 2,000 euros. To buy US dollars, always bring an ID card or passport.",
 "s2h": "Larger amounts, prepared ahead",
 "s2p": "For more than 2,000 euros, call a day earlier and the money will be ready, in the notes you need. Bring an ID. Your discretion matters to us.",
 "s3h": "No commission, with a receipt",
 "s3p": "We charge no commission. Companies get a confirmation for their books with every exchange, and regular cooperation is possible.",
 "wTitle": "Bulevar Kralja Aleksandra 297",
 "wSub": "If you come by car, look for parking in the side streets.",
 "w1": "Cvetkova pijaca stop<br>trams 2, 6, 7, 12 and 14",
 "w2": "Zvezdara, Belgrade",
 "kTitle": "Good to know before you exchange",
 "k1h": "Buy rate",
 "k1p": "The rate at which we buy currency from you.",
 "k2h": "Middle rate",
 "k2p": "Between the buy and sell rates. The National Bank of Serbia publishes the official one.",
 "k3h": "Sell rate",
 "k3p": "The rate at which we sell currency to you.",
 "t1h": "Why does the euro rate change?",
 "t1p": "It follows the market, so today’s rate differs from yesterday’s. An authorised exchange office stays within 1.25% above or below the official middle rate.",
 "t2h": "When is the best time to come?",
 "t2p": "For ordinary amounts the differences during the day are small, so come when it suits you. It is usually quieter in the morning and midweek. For several thousand euros, call a day earlier.",
 "fTitle": "You ask, we answer",
 "nlTitle": "We’ll tell you when the rate is good",
 "nlText": "Leave your email and we’ll send you news about rates and offers.",
 "nlLab": "Your email",
 "nlBtn": "Subscribe",
 "nlC1": "I agree to receive updates and accept the",
 "priv": "privacy policy",
 "foot": "Bulevar Kralja Aleksandra 297, Belgrade, Zvezdara. Weekdays 08:00 to 20:00, Saturdays 09:00 to 15:00, closed on Sundays. Call us about public holidays.",
 "fPriv": "Privacy policy",
 "fCook": "Cookies",
 "fSet": "Cookie settings",
 "dCall": "Call",
 "ckText": "We only need to remember your choice. With your consent we turn on statistics and marketing.",
 "ckAll": "Accept all",
 "ckNo": "Reject all",
 "ckSet": "Settings",
 "st1": "dinars for one euro",
 "st1p": "The official middle rate of the National Bank of Serbia. Call 064 1698978 for our own rate.",
 "st2": "dinars for one hundred euros",
 "st2p": "A guide, at the middle rate. We charge no commission and no hidden costs.",
 "w3": "2 minutes on foot",
 "wHours": "Opening hours",
 "wCont": "Contact"
};
const TXT = {
 "sr": {
  "faqs": [
   {
    "q": "Da li mi treba lična karta za zamenu novca?",
    "a": "Za evre i većinu valuta lična karta nije potrebna za uobičajene iznose. Za kupovinu američkih dolara lična karta ili pasoš su obavezni, jer je to pravilo Narodne banke Srbije radi zaštite od falsifikata. Ličnu kartu ponesite i za iznose preko 2.000 evra."
   },
   {
    "q": "Da li menjačnica Z.PRINCIP naplaćuje proviziju?",
    "a": "Ne. Kurs koji vidite na tabli je kurs koji dobijate na šalteru. Po važećim propisima, ovlašćeni menjači ne naplaćuju proviziju pri otkupu i prodaji ispravnih evro novčanica."
   },
   {
    "q": "Koliki kurs smeju da imaju menjačnice?",
    "a": "Kurs u ovlašćenim menjačnicama kreće se u rasponu od ±1,25% u odnosu na zvanični srednji kurs Narodne banke Srbije. Zato je kurs u menjačnici obično povoljniji nego u bankama, koje nemaju to ograničenje. Menjačnica Z.PRINCIP uvek drži kurs u skladu sa propisima NBS."
   },
   {
    "q": "Koje valute mogu da zamenim u menjačnici Z.PRINCIP?",
    "a": "Najčešće menjate evre, dolare, švajcarske franke i britanske funte. Na kursnoj listi su i australijski i kanadski dolar, kao i švedska, norveška i danska kruna. Za dostupnost određene valute pozovite menjačnicu Z.PRINCIP unapred."
   },
   {
    "q": "Mogu li da zamenim veći iznos, na primer nekoliko hiljada evra?",
    "a": "Možete. Za iznose preko 2.000 evra preporučujemo da pozovete dan ranije na 064 1698978, kako bi menjačnica Z.PRINCIP pripremila dovoljno gotovine i odgovarajuće apoene. Za veće iznose ponesite ličnu kartu."
   },
   {
    "q": "Da li menjačnica Z.PRINCIP menja oštećene ili pocepane novčanice?",
    "a": "Zakon ne obavezuje menjačnice da prihvate oštećen novac, ali menjačnica Z.PRINCIP može da pogleda novčanicu i proceni. Jako oštećene novčanice menjaju banke (ako je sačuvano više od 50% novčanice) ili centralna banka zemlje koja je izdala novac."
   },
   {
    "q": "Da li dobijam potvrdu o zameni?",
    "a": "Da. Na vaš zahtev menjačnica Z.PRINCIP izdaje potvrdu o izvršenoj transakciji. Potvrda je posebno korisna firmama za knjigovodstvo."
   },
   {
    "q": "Koje je radno vreme? Da li radite subotom i nedeljom?",
    "a": "Menjačnica Z.PRINCIP radi radnim danima od 08:00 do 20:00 i subotom od 09:00 do 15:00. Nedeljom ne radimo. Tokom državnih praznika radno vreme može biti izmenjeno."
   },
   {
    "q": "Gde se nalazi menjačnica Z.PRINCIP i gde da parkiram?",
    "a": "Menjačnica Z.PRINCIP je na Bulevaru Kralja Aleksandra 297, na Zvezdari u Beogradu, kod Cvetkove pijace. Parking možete pronaći u sporednim ulicama, a lako se stiže i tramvajem."
   }
  ],
  "privacy": [
   "Menjačnica Z.PRINCIP poštuje privatnost posetilaca ovog sajta. Ova politika objašnjava koje podatke prikupljamo i kako ih koristimo.",
   "Kontakt: kada nas pozovete telefonom ili pošaljete email, te podatke koristimo isključivo da bismo odgovorili na vaš upit.",
   "Statistika (Google Analytics): uz vašu saglasnost koristimo Google Analytics (kolačići _ga) da bismo anonimno merili broj poseta i način korišćenja sajta, kako bismo ga poboljšali. Ovi kolačići se ne učitavaju dok ih ne prihvatite, a saglasnost možete povući u svakom trenutku preko „Podešavanja kolačića“ u podnožju sajta.",
   "Marketing i remarketing: uz vašu saglasnost koristimo marketinške kolačiće i alate trećih strana (npr. Google i Meta) kako bismo merili posete i prikazivali vam relevantne oglase na drugim sajtovima i mrežama (remarketing). Ovi kolačići se ne učitavaju dok ih ne prihvatite, a saglasnost možete povući u svakom trenutku preko „Podešavanja kolačića“ u podnožju sajta.",
   "Email komunikacija: ako nam ostavite email ili se prijavite za obaveštenja, možemo vam slati informacije i ponude uz vašu saglasnost. Svaki mejl sadrži link za odjavu, a odjaviti se možete i slanjem zahteva na zoran3405@gmail.com.",
   "Vaša prava: možete tražiti uvid, ispravku, brisanje ili ograničenje obrade svojih podataka, kao i povlačenje saglasnosti, slanjem zahteva na zoran3405@gmail.com.",
   "Kontakt rukovaoca: Menjačnica Z.PRINCIP, Bulevar Kralja Aleksandra 297, Beograd, Zvezdara. Email: zoran3405@gmail.com. Telefon: +381 64 1698978."
  ],
  "cookies": [
   "Ovaj sajt koristi tri vrste kolačića. Neophodni pamte samo vaš izbor i uvek su uključeni jer bez njih sajt ne radi.",
   "Statistički kolačići (Google Analytics, _ga) anonimno mere broj poseta i korišćenje sajta. Učitavaju se isključivo ako date saglasnost.",
   "Marketinški kolačići (remarketing) služe za oglašavanje i merenje poseta, preko alata trećih strana kao što su Google i Meta. Učitavaju se isključivo ako date saglasnost.",
   "Svoj izbor možete promeniti ili povući u svakom trenutku preko „Podešavanja kolačića“ u podnožju sajta, ili brisanjem podataka pregledača."
  ]
 },
 "en": {
  "faqs": [
   {
    "q": "Do I need an ID to exchange money?",
    "a": "For euros and most currencies, no ID is needed for ordinary amounts. To buy US dollars, an ID or passport is mandatory, a National Bank of Serbia rule to protect against counterfeits. Bring an ID for amounts over 2,000 euros too."
   },
   {
    "q": "Does exchange office Z.PRINCIP charge commission?",
    "a": "No. The rate you see on the board is the rate you get at the counter. Under current regulations, authorised dealers charge no commission when buying and selling valid euro banknotes."
   },
   {
    "q": "What rate are exchange offices allowed to set?",
    "a": "Rates at authorised exchange offices stay within ±1.25% of the official middle rate of the National Bank of Serbia. That is why an exchange office is usually more favourable than a bank, which has no such limit. Z.PRINCIP always keeps its rate within NBS rules."
   },
   {
    "q": "Which currencies can I exchange at Z.PRINCIP?",
    "a": "Most often euros, dollars, Swiss francs and British pounds. The rate list also includes the Australian and Canadian dollar, and the Swedish, Norwegian and Danish krone. Call Z.PRINCIP ahead to check availability of a specific currency."
   },
   {
    "q": "Can I exchange a larger amount, for example several thousand euros?",
    "a": "Yes. For amounts over 2,000 euros we recommend calling a day earlier at 064 1698978 so Z.PRINCIP can prepare enough cash and the right denominations. Bring an ID for larger amounts."
   },
   {
    "q": "Does Z.PRINCIP exchange damaged or torn banknotes?",
    "a": "The law does not oblige exchange offices to accept damaged money, but Z.PRINCIP can look at the banknote and assess it. Badly damaged notes are exchanged by banks (if more than 50% of the note remains) or by the central bank of the issuing country."
   },
   {
    "q": "Do I get a receipt for the exchange?",
    "a": "Yes. On request, Z.PRINCIP issues a confirmation of the completed transaction. The receipt is especially useful for companies and their accounting."
   },
   {
    "q": "What are your working hours? Are you open on weekends?",
    "a": "Z.PRINCIP works weekdays from 08:00 to 20:00 and Saturdays from 09:00 to 15:00. We are closed on Sundays. Working hours may change on public holidays."
   },
   {
    "q": "Where is Z.PRINCIP located and where can I park?",
    "a": "Z.PRINCIP is at Bulevar Kralja Aleksandra 297, in Zvezdara, Belgrade, near Cvetkova pijaca. You can find parking in the side streets, and it is easy to reach by tram."
   }
  ],
  "privacy": [
   "Exchange office Z.PRINCIP respects the privacy of visitors to this website. This policy explains what data we collect and how we use it.",
   "Contact: when you call us or send an email, we use that data solely to answer your enquiry.",
   "Statistics (Google Analytics): with your consent, we use Google Analytics (the _ga cookies) to anonymously measure the number of visits and how the site is used, so we can improve it. These cookies do not load until you accept them, and you can withdraw consent at any time via “Cookie settings” in the site footer.",
   "Marketing and remarketing: with your consent, we use marketing cookies and third-party tools (e.g. Google and Meta) to measure visits and show you relevant ads on other sites and networks (remarketing). These cookies do not load until you accept them, and you can withdraw consent at any time via “Cookie settings” in the site footer.",
   "Email communication: if you give us your email or subscribe to updates, we may send you information and offers with your consent. Every email includes an unsubscribe link, and you can also unsubscribe by writing to zoran3405@gmail.com.",
   "Your rights: you may request access, correction, deletion or restriction of processing of your data, and withdraw consent, by writing to zoran3405@gmail.com.",
   "Controller contact: Exchange office Z.PRINCIP, Bulevar Kralja Aleksandra 297, Belgrade, Zvezdara. Email: zoran3405@gmail.com. Phone: +381 64 1698978."
  ],
  "cookies": [
   "This site uses three types of cookies. Essential cookies only remember your choice and are always on because the site cannot work without them.",
   "Statistics cookies (Google Analytics, _ga) anonymously measure the number of visits and how the site is used. They load only if you give consent.",
   "Marketing (remarketing) cookies are used for advertising and measuring visits, via third-party tools such as Google and Meta. They load only if you give consent.",
   "You can change or withdraw your choice at any time via “Cookie settings” in the site footer, or by clearing your browser data."
  ]
 }
};

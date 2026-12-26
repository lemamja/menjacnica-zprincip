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
 "wSub": "In the side streets",
 "kCar": "Parking",
 "kMail": "Email",
 "kTel": "Phone",
 "kAdr": "Address",
 "kAdv": "Bulevar Kralja Aleksandra 297, Zvezdara",
 "kSt": "Transport",
 "mSt": "Tram stop",
 "p1": "Bus 309 terminus",
 "p2": "Maxi supermarket",
 "p3": "Cvetkova market",
 "p4": "Tabor restaurant",
 "p5": "Faculty of Applied Arts",
 "p6": "Zvezdara Health Centre",
 "p7": "SC Olimp",
 "p8": "The Pijaca",
 "mapG": "Open in Google Maps",
 "kTitle": "Good to know before you exchange",
 "k1h": "Buy rate",
 "k1p": "The rate at which we buy currency from you.",
 "k2h": "Middle rate",
 "k2p": "Between the buy and sell rates. The National Bank of Serbia publishes the official one.",
 "k3h": "Sell rate",
 "k3p": "The rate at which we sell currency to you.",
 "t1h": "Why does the rate change?",
 "t1p": "It depends on supply and demand in the market, so it is a little different every day.",
 "fTitle": "You ask, we answer",
 "fName": "Registered company name",
 "fAdr": "Address",
 "fAdrV": "Bulevar kralja Aleksandra 297, Belgrade, Zvezdara",
 "fTel": "Phone",
 "fMb": "Company number",
 "fNbs": "Exchange office number, NBS register",
 "fPriv": "Privacy policy",
 "fCook": "Cookies",
 "dCall": "Call",
 "st1": "dinars for one euro",
 "st1p": "The official middle rate of the National Bank of Serbia. Call 064 1698978 for our own rate.",
 "w3": "Cvetkova pijaca stop<small>Trams 2, 6, 7, 12 and 14, two minutes on foot</small>",
 "wHours": "Opening hours",
 "din": "dinars",
 "gN": "Slide along the line to see each day.",
 "nBtn": "Tell us in advance",
 "aT": "Tell us about a larger amount",
 "aP": "Fill in what you need and send us a message. We’ll get back to you to agree the rate and prepare the money.",
 "aL": "By regulation, buying more than 5,000 euros in foreign cash must be announced on the previous working day.",
 "aA": "Amount",
 "aDay": "When you’re coming",
 "aName": "Your name (optional)",
 "aS": "Send a text",
 "aM": "Send an email"
};
const TXT = {
 "sr": {
  "faqs": [
   {
    "q": "Da li mi treba lična karta za zamenu novca?",
    "a": "Za evre i većinu valuta lična karta nije potrebna za uobičajene iznose. Kada kupujete novčanice od 50 ili 100 američkih dolara, lična karta ili pasoš su obavezni, jer se vaši podaci i brojevi novčanica upisuju u potvrdu. To pravilo Narodne banke Srbije vas štiti od falsifikata. Ličnu kartu ponesite i za iznose preko 2.000 evra."
   },
   {
    "q": "Da li menjačnica Z.PRINCIP naplaćuje proviziju?",
    "a": "Ne. Kurs koji vidite na tabli je kurs koji dobijate na šalteru. Po važećim propisima, ovlašćeni menjači ne naplaćuju proviziju pri otkupu i prodaji ispravnih evro novčanica."
   },
   {
    "q": "Koliki kurs smeju da imaju menjačnice?",
    "a": "Za evro postoji granica. Kupovni kurs ne sme biti više od 1,25% ispod, a prodajni više od 1,25% iznad zvaničnog srednjeg kursa Narodne banke Srbije za taj dan. Za ostale valute ta granica ne važi, pa kurs proverite na tabli ili pozovite."
   },
   {
    "q": "Koje valute mogu da zamenim u menjačnici Z.PRINCIP?",
    "a": "Najčešće menjate evre, dolare, švajcarske franke i britanske funte. Na kursnoj listi su i australijski i kanadski dolar, kao i švedska, norveška i danska kruna. Za dostupnost određene valute pozovite menjačnicu Z.PRINCIP unapred."
   },
   {
    "q": "Mogu li da zamenim veći iznos, na primer nekoliko hiljada evra?",
    "a": "Možete. Za iznose preko 2.000 evra javite se dan ranije na 064 1698978 ili preko forme „Najavite veći iznos“, da pripremimo dovoljno gotovine i odgovarajuće apoene. Ako kupujete devize u vrednosti preko 5.000 evra, najava prethodnog radnog dana je obavezna po propisu. Ponesite ličnu kartu."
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
    "a": "Menjačnica Z.PRINCIP radi radnim danima od 08:00 do 20:00 i subotom od 09:00 do 15:00. Nedeljom ne radimo."
   },
   {
    "q": "Gde se nalazi menjačnica Z.PRINCIP i gde da parkiram?",
    "a": "Menjačnica Z.PRINCIP je na Bulevaru Kralja Aleksandra 297, na Zvezdari u Beogradu, kod Cvetkove pijace. Parking možete pronaći u sporednim ulicama, a lako se stiže i tramvajem."
   }
  ],
  "cookies": [
   "Ovaj sajt ne koristi kolačiće, ni za reklame ni za merenje poseta. Zato vas i ne pitamo za saglasnost.",
   "Vaš pregledač pamti samo jezik koji izaberete, da bi se sajt sledeći put otvorio na njemu. Taj podatak ostaje na vašem uređaju i možete ga obrisati u podešavanjima pregledača."
  ],
  "privacy": [
   "Menjačnica Z.PRINCIP poštuje privatnost posetilaca ovog sajta. Sajt nema reklame, ne meri posete i ne koristi kolačiće za praćenje.",
   "Kontakt i najava zamene: forma za najavu samo sastavi poruku na vašem uređaju. Sajt je ne šalje i ne čuva, nego je vi šaljete svojim SMS-om ili mejlom. Podatke iz poruke, mejla ili poziva koristimo samo da vam odgovorimo i pripremimo zamenu.",
   "Šta se pamti: vaš pregledač pamti samo jezik koji ste izabrali.",
   "Tehnički podaci: sajt je na servisu GitHub Pages, a srednji kurs preuzima sa kurs.resenje.org. Kao i pri svakoj poseti sajtu, te usluge vide vašu IP adresu.",
   "Vaša prava: možete tražiti uvid, ispravku, brisanje ili ograničenje obrade svojih podataka, slanjem zahteva na zoran3405@gmail.com.",
   "Kontakt rukovaoca: Tijana Nedeljković PR Menjačnica Z. Princip Beograd, Bulevar Kralja Aleksandra 297, Beograd, Zvezdara. Email: zoran3405@gmail.com. Telefon: +381 64 1698978."
  ]
 },
 "en": {
  "faqs": [
   {
    "q": "Do I need an ID to exchange money?",
    "a": "For euros and most currencies, no ID is needed for ordinary amounts. When you buy 50 or 100 US dollar notes, an ID or passport is mandatory, because your details and the note numbers go on the receipt. This National Bank of Serbia rule protects you against counterfeits. Bring an ID for amounts over 2,000 euros too."
   },
   {
    "q": "Does exchange office Z.PRINCIP charge commission?",
    "a": "No. The rate you see on the board is the rate you get at the counter. Under current regulations, authorised dealers charge no commission when buying and selling valid euro banknotes."
   },
   {
    "q": "What rate are exchange offices allowed to set?",
    "a": "The euro has a limit. The buy rate may not be more than 1.25% below, and the sell rate not more than 1.25% above, the official middle rate of the National Bank of Serbia for that day. The limit does not cover other currencies, so check the board or call us."
   },
   {
    "q": "Which currencies can I exchange at Z.PRINCIP?",
    "a": "Most often euros, dollars, Swiss francs and British pounds. The rate list also includes the Australian and Canadian dollar, and the Swedish, Norwegian and Danish krone. Call Z.PRINCIP ahead to check availability of a specific currency."
   },
   {
    "q": "Can I exchange a larger amount, for example several thousand euros?",
    "a": "Yes. For amounts over 2,000 euros, call a day earlier on 064 1698978 or use the form “Tell us about a larger amount”, so we can prepare enough cash and the right notes. If you are buying foreign cash worth more than 5,000 euros, announcing it on the previous working day is required by regulation. Bring an ID."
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
    "a": "Z.PRINCIP works weekdays from 08:00 to 20:00 and Saturdays from 09:00 to 15:00. We are closed on Sundays."
   },
   {
    "q": "Where is Z.PRINCIP located and where can I park?",
    "a": "Z.PRINCIP is at Bulevar Kralja Aleksandra 297, in Zvezdara, Belgrade, near Cvetkova pijaca. You can find parking in the side streets, and it is easy to reach by tram."
   }
  ],
  "cookies": [
   "This website uses no cookies, neither for advertising nor for measuring visits. That is why we do not ask for your consent.",
   "Your browser only remembers the language you choose, so the site opens in it next time. That stays on your device, and you can delete it in your browser settings."
  ],
  "privacy": [
   "Exchange office Z.PRINCIP respects the privacy of visitors to this website. The site has no ads, does not measure visits and uses no tracking cookies.",
   "Contact and advance notice: the form only puts a message together on your device. The site does not send or store it; you send it yourself by text or email. We use details from a message, email or call only to answer you and prepare the exchange.",
   "What is remembered: your browser only remembers the language you chose.",
   "Technical data: the site is hosted on GitHub Pages and loads the middle rate from kurs.resenje.org. As with any website visit, these services see your IP address.",
   "Your rights: you may request access, correction, deletion or restriction of processing of your data, by writing to zoran3405@gmail.com.",
   "Controller contact: Tijana Nedeljković PR Menjačnica Z. Princip Beograd, Bulevar Kralja Aleksandra 297, Belgrade, Zvezdara. Email: zoran3405@gmail.com. Phone: +381 64 1698978."
  ]
 }
};

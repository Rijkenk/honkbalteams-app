// Instellingen voor de clubapp van Uitsmijters '55.
// Elke club heeft een eigen map met een eigen config.js en logo. De rest (app.js, style.css, index.html, sw.js) maakt scripts/build.mjs.
window.CLUB = {
  id: "u55",
  naam: "Uitsmijters '55",
  kort: "U55", // korte naam onder het app-icoon
  plaats: "Almelo",
  sub: "Honk- en softbalvereniging Almelo · sinds 1955",
  site: "https://www.uitsmijters55.nl",
  domein: "app.uitsmijters55.nl", // eigen webadres van de app (leeg = alleen via de map)
  logo: "icons/logo.jpg",
  // Clubkleuren: hoofd = kopbalk en datumblokjes (donker), accent = knoppen en lijnen. Leeg = de U55-kleuren.
  kleuren: {},

  // Alleen voor de koppeling (backend/u55/Code.gs): nieuws van de clubsite en de Google Agenda van de club
  nieuwsFeed: "https://www.uitsmijters55.nl/index.php/component/content/category/nieuws?Itemid=101&format=feed&type=rss&limit=30",
  googleAgenda: "e03cmdgh8rq19k1b24se3kn6ss@group.calendar.google.com", // "U55 Activiteiten"

  // Webadres van de Google Apps Script-koppeling (zie backend/LEESMIJ.md). Leeg = alleen-lezen modus met voorbeeldgegevens.
  api: "https://script.google.com/macros/s/AKfycbzN7vykJNfGBSP6lJ8FC-aPZ3Ow3UGJVYE7OV1vmLawRTvvAuwnL3Q9V5mJPDddSBGvIQ/exec",

  // KNBSB/FOYS: openbare competitiegegevens (opgehaald via de koppeling hierboven)
  foys: { federationId: "d82c5610-66b2-4939-9897-8dac34becfc5", clubId: "0b84a685-dbef-4a60-b965-49b2a7df7f6d" },
  teams: {
    "MH-1": { naam: "Heren", klasse: "t-heren" },
    "MHU15-1": { naam: "U15", klasse: "t-u15" },
    "MHU12-1": { naam: "U12", klasse: "t-u12" },
    "MBeeBallU12-1": { naam: "BeeBall", klasse: "t-bee" }
  },

  socials: [
    { naam: "Facebook", url: "https://www.facebook.com/hsvuitsmijters55", icoon: "facebook" },
    { naam: "Instagram", url: "https://www.instagram.com/uitsmijters55/", icoon: "instagram" },
    { naam: "X (Twitter)", url: "https://twitter.com/uitsmijters55", icoon: "x" }
  ],

  // Vaste jaaragenda (concept 2027). "datum" bepaalt de volgorde en wanneer aanmeldingen worden opgeruimd (1 maand erna).
  // d en m zijn wat er in het datumblokje staat. Activiteiten die AC en bestuur in de app toevoegen komen hier automatisch bij.
  agendaTitel: "Jaaragenda 2027",
  agendaDoorlopend: ["Hamburgers en hotdogs bij de thuiswedstrijden van Heren 1, samen met de vrijwilligers", "Pupil van de week bij de thuiswedstrijden (proef)"],
  agenda: [
    { id: "nieuwjaar", datum: "2027-01-16", d: "16", m: "jan", titel: "Nieuwjaarsborrel met loterij", tekst: "Proosten op 2027 met loten, sjoelen en muziekbingo.", wie: "Alle leden", tags: ["Kantine"], aanmelden: true },
    { id: "valentijn", datum: "2027-02-13", d: "13", m: "feb", titel: "Valentijnsbingo", tekst: "Bingo met mooie prijzen van onze sponsors. Kaartverkoop vanaf half januari.", wie: "Alle leden", tags: ["Kantine"], kaarten: "https://app.clubcollect.com/forms/nl/uitsmijters-55/aanmeldformulier-u55-bingo" },
    { id: "pasen", datum: "2027-03-28", d: "28", m: "mrt", titel: "Paasontbijt", tekst: "Samen ontbijten op de club.", wie: "Alle leden", tags: ["Of ma 29 mrt"], aanmelden: true },
    { id: "opening", datum: "2027-04-11", d: "10-11", m: "apr", titel: "Openingsweekend", tekst: "Aftrap van seizoen 2027 met hamburgers en hotdogs.", wie: "Alle leden", tags: ["Za en zo"] },
    { id: "jeugd", datum: "2027-06-20", d: "18-20", m: "jun", titel: "Jeugdweekend", tekst: "Kampeerweekend op de club met een kinderbingo.", wie: "Jeugd", tags: ["Vr t/m zo", "Vaderdagweekend"], aanmelden: true },
    { id: "toernooi", datum: "2027-07-04", d: "3-4", m: "jul", titel: "Toernooiweekend Heren 1", tekst: "Een weekend vol honkbal. Kom kijken en aanmoedigen!", wie: "Heren 1 en publiek", tags: ["Za en zo"] },
    { id: "driekamp", datum: "2027-09-18", d: "18", m: "sep", titel: "Driekamptoernooi", tekst: "Ouders tegen kids en oud-leden tegen Heren 1, met bbq en pubquiz.", wie: "Alle leden", tags: ["Zaterdag"], aanmelden: true },
    { id: "halloween", datum: "2027-10-30", d: "30", m: "okt", titel: "Halloweenbingo", tekst: "Griezelen met bingo.", wie: "Alle leden", tags: ["Kantine"], kaarten: "https://app.clubcollect.com/forms/nl/uitsmijters-55/aanmeldformulier-u55-bingo" },
    { id: "choco", datum: "2027-11-07", d: "nov", m: "2027", titel: "Chocoladeletteractie", tekst: "Steun de club: verkoop of bestel chocoladeletters.", wie: "Verkoop door leden", tags: ["Begin november"] },
    { id: "sint", datum: "2027-11-27", d: "27", m: "nov", titel: "Sinterklaasfeest", tekst: "Sinterklaas komt op bezoek bij de beeball en de pupillen.", wie: "Beeball en pupillen", tags: ["Of zo 28 nov"], aanmelden: true },
    { id: "kerstkaart", datum: "2027-12-05", d: "dec", m: "2027", titel: "Kerstkaart", tekst: "Met de uitnodiging voor de nieuwjaarsborrel van 2028.", wie: "Alle leden", tags: ["Begin december"] }
  ],

  // Blokken in de Club-tab: [titel, ondertitel, pad op de clubsite, icoon, teamklasse]
  clubBlokken: [
    { kop: "Meedoen", items: [
      ["Gratis proefles", "Kom een keer meetrainen", "/index.php/proeflessen", "bal"],
      ["Trainingstijden", "Wanneer en waar", "/index.php/training", "klok"],
      ["Lid worden", "Alles over het lidmaatschap", "/index.php/lid-worden/informatie-lidmaatschap", "plus"],
      ["Inschrijven", "Direct het formulier invullen", "/index.php/lid-worden/inschrijfformulier", "pen"],
      ["Contributie", "Bedragen en betalen", "/index.php/lid-worden/informatie-contributiebetaling", "euro"],
      ["Clubtenue", "Wat heb je nodig", "/index.php/lid-worden/honkbal-tenue-uitsmijters-55", "shirt"] ] },
    { kop: "Teams", items: [
      ["Heren 1", "Senioren honkbal", "/index.php/teams/senioren-honkbal/h1-team", "team", "t-heren"],
      ["U15", "Aspiranten honkbal", "/index.php/teams/aspiranten-honkbal/u15-team", "team", "t-u15"],
      ["U12", "Pupillen honkbal", "/index.php/teams/pupillen-honkbal/u12-team", "team", "t-u12"],
      ["Beeball", "De jongste spelers", "/index.php/teams/beeball/bml-team", "team", "t-bee"],
      ["Recreanten", "Softbal voor iedereen", "/index.php/teams/recreanten-softbal", "team"] ] },
    { kop: "Clubinfo", items: [
      ["Agenda op de site", "Alle clubdata", "/index.php/nieuws/u55-agenda", "kal"],
      ["Nieuwsbrief", "Lees de laatste editie", "/index.php/nieuws/u55-nieuwsbrief", "mail"],
      ["Foto's", "Fotogalerij", "/index.php/info/foto-gallery", "foto"],
      ["Sponsoring", "Steun de club", "/index.php/sponsoring/sponsor-informatie-acties-sponsors", "ster"],
      ["SponsorKliks", "Hoe werkt het?", "/index.php/sponsoring/sponsorkliks/hoe-werkt-sponsorkliks", "tas"],
      ["Veilig sporten", "Gedragscodes", "/index.php/info/gedragscodes-en-een-veilige-sportomgeving", "schild"],
      ["Vertrouwenspersoon", "Voor als iets niet goed voelt", "/index.php/info/vertrouwenspersoon", "praat"],
      ["Over ons", "De club sinds 1955", "/index.php/info/over-ons", "info"],
      ["Contact", "Bestuur en adres", "/index.php/contact", "tel"] ] }
  ],

  // SponsorKliks: winkel online via deze link, de club krijgt commissie. In de genoemde periodes staat er een grote oproep bovenaan de Agenda.
  sponsorkliks: {
    url: "https://www.sponsorkliks.com/products/shops.php?club=3408",
    uitleg: "https://www.uitsmijters55.nl/index.php/sponsoring/sponsorkliks/hoe-werkt-sponsorkliks",
    tekst: "Shop je online via SponsorKliks, dan krijgt de club een deel van het aankoopbedrag. Jij betaalt niets extra.",
    acties: [
      { van: "11-01", tot: "12-31", titel: "Sint- en kerstinkopen? Steun de club!", tekst: "Bestel je cadeaus, en je staatslot voor Oud en Nieuw, via SponsorKliks. De club krijgt commissie, jij betaalt niets extra." }
    ]
  },

  privacy: "Alleen je voornaam als je je aanmeldt voor een activiteit of dienst. Die zien alleen de AC en het bestuur. We verwijderen hem uiterlijk een maand na de activiteit. Geen adressen, telefoonnummers of geboortedata.",
  privacyUrl: "https://www.uitsmijters55.nl/index.php/info/disclaimer-privacy-statement"
};

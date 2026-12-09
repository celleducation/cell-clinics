import type {Berufsgruppe} from "./professions";
export type Clinic = {
  berufsgruppe: Berufsgruppe;
  slug: string;
  name: string;
  practitioner: string;
  city: string;
  region: string;
  countryCode: "DE" | "AT" | "CH" | "ES" | "RS";
  profileAvailable?: boolean;
  listingOnly?: boolean;
  modelClinic?: boolean;
  coordinates: {lat: number; lng: number};
  summary?: string;
  intro?: string;
  images?: string[];
  website?: string;
  contactEmail?: string;
  phone?: string;
  address?: string;
};

const clinicDirectory: Clinic[] = [
  {
    slug: "carsten-queisser-bad-harzburg",
    name: "Praxis Dr. med. Carsten Queißer",
    practitioner: "Dr. med. Carsten Queißer",
    berufsgruppe: "Arztpraxis",
    city: "Bad Harzburg",
    region: "Niedersachsen",
    countryCode: "DE",
    coordinates: {lat: 51.8778095, lng: 10.5593652},
    address: "Herzog-Wilhelm-Straße 86, 38667 Bad Harzburg, Deutschland",
    website: "https://www.praxis-dr-queisser.de/",
    contactEmail: "info@praxis-dr-queisser.de",
    phone: "+49 5322 50757"
  },
  {
    slug: "vladimir-vukov-belgrad",
    name: "Dr. Vladimir Vukov · Atlas-Klinik",
    practitioner: "Dr. Vladimir Vukov",
    berufsgruppe: "Arztpraxis",
    city: "Belgrad",
    region: "Beograd",
    countryCode: "RS",
    coordinates: {lat: 44.8168834, lng: 20.4801974},
    address: "Osmana Đikića 3, 11000 Beograd, Serbien",
    website: "https://atlasklinika.com/en/eksperti/vladimir-vukov/",
    phone: "+381 11 7858 888"
  },
  {
    slug: "nikolaus-linde-st-gallen",
    name: "Dr. med. Nikolaus Linde · St. Gallen",
    practitioner: "Dr. med. Nikolaus Linde",
    berufsgruppe: "Arztpraxis",
    city: "St. Gallen",
    region: "St. Gallen",
    countryCode: "CH",
    coordinates: {lat: 47.4313040, lng: 9.3964967},
    address: "Rorschacher Strasse 150, 9000 St. Gallen, Schweiz",
    website: "https://www.drlinde.com/",
    phone: "+41 71 250 17 17"
  },
  {
    slug: "alina-khmelyova-zuerich",
    name: "Praxis Dr. med. (UA) Alina Khmelyova",
    practitioner: "Dr. med. (UA) Alina Khmelyova",
    berufsgruppe: "Arztpraxis",
    profileAvailable: true,
    city: "Zürich",
    region: "Zürich",
    countryCode: "CH",
    coordinates: {lat: 47.3897523, lng: 8.4933264},
    address: "Hohlstrasse 532, 8048 Zürich",
    website: "https://www.vivahub.ch/praxis-dr-med-alina-khmelyova",
    phone: "+41 44 538 35 85",
    images: ["/clinics/alina-khmelyova/portrait.webp"]
  },
  {
    slug: "youn-ju-lee-kassel",
    name: "Praxis Dr. med. Youn-Ju Lee",
    practitioner: "Dr. med. Youn-Ju Lee",
    berufsgruppe: "Arztpraxis",
    profileAvailable: true,
    city: "Kassel",
    region: "Hessen",
    countryCode: "DE",
    coordinates: {lat: 51.2955418, lng: 9.4521680},
    address: "Rhönplatz 2, 34134 Kassel",
    website: "https://praxis-dr-lee-kassel.de/",
    phone: "+49 561 401518",
    contactEmail: "info@praxis-rhoenplatz.de",
    images: ["/clinics/youn-ju-lee/portrait.webp"]
  },
  {
    slug: "ronja-loeber-handwerker-kassel",
    name: "For You - Holistic Medical Aesthetics",
    practitioner: "Dr. med. Ronja Löber-Handwerker",
    berufsgruppe: "Arztpraxis",
    city: "Kassel",
    region: "Hessen",
    countryCode: "DE",
    profileAvailable: true,
    coordinates: {lat: 51.3144341, lng: 9.4908502},
    address: "Wilhelmsstraße 1, 34117 Kassel",
    website: "https://www.for-you-aesthetics.de/",
    contactEmail: "info@for-you-aesthetics.de",
    phone: "+49 175 9625216",
    images: ["/clinics/ronja-loeber-handwerker/portrait-new.webp"]
  },
  {
    slug: "franziska-eisenbrandt-eggenstein-leopoldshafen",
    name: "Praxis Dr. Eisenbrandt",
    practitioner: "Dr. med. Franziska Eisenbrandt",
    berufsgruppe: "Arztpraxis",
    profileAvailable: true,
    city: "Eggenstein-Leopoldshafen",
    region: "Baden-Württemberg",
    countryCode: "DE",
    coordinates: {lat: 49.0910757, lng: 8.4061116},
    address: "Kopenhagener Straße 11, 76344 Eggenstein-Leopoldshafen",
    contactEmail: "dr.franziska.eisenbrandt@gmx.net",
    images: ["/clinics/franziska-eisenbrandt/portrait.webp"]
  },
  {
    slug: "michael-wittke-celle",
    berufsgruppe: "Arztpraxis",
    name: "Privatpraxis Dr. Michael Wittke",
    practitioner: "Dr. Michael Wittke",
    city: "Celle",
    region: "Niedersachsen",
    countryCode: "DE",
    coordinates: {lat: 52.6183626, lng: 10.0764547},
    contactEmail: "info@privatpraxis-drwittke.de",
    phone: "+49 5141 9344071",
    address: "Sägemühlenstraße 3, 29221 Celle, Deutschland"
  },
  {
    slug: "claudia-schmook-bad-soden",
    profileAvailable: true,
    website: "https://www.naturheilpraxis-schmook.de/",
    images: ["/clinics/claudia-schmook/portrait.webp", "/clinics/claudia-schmook/consultation.webp"],
    berufsgruppe: "Heilpraktikerpraxis",
    name: "Naturheilpraxis Claudia Schmook",
    practitioner: "Claudia Schmook",
    city: "Bad Soden am Taunus",
    region: "Hessen",
    countryCode: "DE",
    coordinates: {lat: 50.1569684, lng: 8.4872856},
    contactEmail: "info@naturheilpraxis-schmook.de",
    phone: "+49 6196 9535634",
    address: "Altenhainer Straße 21, 65812 Bad Soden am Taunus, Deutschland"
  },
  {
    slug: "ulrike-hollneck-nuernberg",
    berufsgruppe: "Arztpraxis",
    name: "Dr. Ulrike Hollneck",
    practitioner: "Dr. Ulrike Hollneck",
    city: "Nürnberg",
    region: "Bayern",
    countryCode: "DE",
    coordinates: {lat: 49.4601311, lng: 11.0315043},
    contactEmail: "hallo@dr-ulrike-hollneck.de",
    phone: "+49 911 13322897",
    address: "Fürther Straße 244a (Auf AEG), 90429 Nürnberg, Deutschland"
  },
  {
    slug: "janine-poranzke-magdeburg",
    berufsgruppe: "Arztpraxis",
    name: "Dr. med. Janine Poranzke",
    practitioner: "Dr. med. Janine Poranzke",
    city: "Magdeburg",
    region: "Sachsen-Anhalt",
    countryCode: "DE",
    coordinates: {lat: 52.1347715, lng: 11.6179397},
    contactEmail: "info@hno-poranzke.de",
    phone: "+49 391 7335671",
    address: "Olvenstedter Straße 14, 39108 Magdeburg, Deutschland"
  },
  {
    slug: "peter-degano-bendinat",
    profileAvailable: true,
    website: "https://www.dentacare-mallorca.com/",
    contactEmail: "clinic@df-mallorca.com",
    berufsgruppe: "Zahnarztpraxis",
    name: "DentaCare Mallorca · Dr. Peter Degano",
    practitioner: "Dr. Peter Degano",
    city: "Bendinat",
    region: "Mallorca",
    countryCode: "ES",
    // Approximate street position from OpenStreetMap, not a verified building pin.
    coordinates: {lat: 39.5401743, lng: 2.5841330},
    phone: "+34 971 101 101",
    address: "Plaza Bendinat, Local B23 + B24, Calle Arquitecto Francisco Casas 17, 07181 Bendinat, Spanien"
  },
  {
    slug: "chris-stephan-seffer-frankfurt",
    berufsgruppe: "Arztpraxis",
    name: "Dr. med. Chris Seffer",
    practitioner: "Dr. med. Chris Seffer",
    city: "Frankfurt am Main",
    region: "Hessen",
    countryCode: "DE",
    coordinates: {lat: 50.1127137, lng: 8.6786966},
    contactEmail: "info@doc-seffer.de",
    phone: "+49 69 6773518-0",
    address: "Rossmarkt 5, 60311 Frankfurt am Main, Deutschland"
  },
  {
    slug: "reinhard-schmehl-ebersberg",
    berufsgruppe: "Arztpraxis",
    name: "Privatpraxis Reinhard Schmehl",
    practitioner: "Reinhard Schmehl",
    city: "Ebersberg",
    region: "Bayern",
    countryCode: "DE",
    profileAvailable: true,
    // Approximate locality position from the practice's public directions map.
    coordinates: {lat: 48.0806029, lng: 11.8982754},
    website: "https://www.praxisschmehl.de/",
    contactEmail: "kontakt@praxisschmehl.de",
    phone: "+49 8092 3043993",
    address: "Hinteregglburg 2, 85560 Ebersberg, Deutschland"
  },
  {
    slug: "dunja-martin-sankt-julian",
    berufsgruppe: "Arztpraxis",
    name: "Dr. med. Dunja Martin",
    practitioner: "Dr. med. Dunja Martin · Neurologie · Online-Beratung",
    city: "Sankt Julian",
    region: "Rheinland-Pfalz",
    countryCode: "DE",
    profileAvailable: true,
    coordinates: {lat: 49.6097401, lng: 7.5143268},
    summary: "Online-Beratung, Schulung und Coaching sowie Vorträge und Gesundheitstage für Unternehmen und Vereine.",
    images: ["/clinics/dunja-martin/portrait.webp", "/clinics/dunja-martin/outdoor.webp"],
    website: "https://drdunjamartin.de/",
    contactEmail: "kontakt@drdunjamartin.de",
    phone: "+49 152 33849922",
    address: "Hauptstraße 80a, 66887 Sankt Julian, Deutschland"
  },
  {
    slug: "alpstein",
    berufsgruppe: "Klinik",
    name: "Alpstein Clinic",
    practitioner: "Annette Heusser",
    city: "Gais",
    region: "Appenzell Ausserrhoden",
    countryCode: "CH",
    profileAvailable: true,
    modelClinic: true,
    coordinates: {lat: 47.3612, lng: 9.4524},
    summary:
      "An integrative medical centre in the Appenzell region combining comprehensive diagnostics with biological and regenerative medicine.",
    intro:
      "Alpstein Clinic takes an integrative view of health and brings together medical diagnostics, biological medicine and an interdisciplinary clinical team in Gais, Switzerland.",
    images: [
      "/clinics/alpstein/interior-1.webp",
      "/clinics/alpstein/recovery.webp",
      "/clinics/alpstein/landscape.webp"
    ],
    website: "https://alpstein-clinic.ch",
    contactEmail: "info@alpstein-clinic.ch",
    phone: "+41 71 791 81 00",
    address: "Dorfplatz 5, 9056 Gais, Switzerland"
  },
  {
    slug: "julia-napolitano-gil-goeppingen",
    berufsgruppe: "Arztpraxis",
    name: "Holysama · Dr. Julia Napolitano Gil",
    practitioner: "Dr. med. Julia Napolitano Gil",
    city: "Göppingen",
    region: "Baden-Württemberg",
    countryCode: "DE",
    coordinates: {lat: 48.7037396, lng: 9.6497879},
    profileAvailable: true,
    images: ["/clinics/holysama/portrait.webp"],
    website: "https://holysama.de/",
    contactEmail: "hallo@holysama.de",
    phone: "+49 151 56196738",
    address: "Schillerplatz 3, 73033 Göppingen, Deutschland"
  },
  {
    slug: "ivan-goecze-mintraching",
    berufsgruppe: "Arztpraxis",
    name: "Praxis Göcze & Hahn",
    practitioner: "Priv.-Doz. Dr. med. Ivan Göcze",
    profileAvailable: true,
    address: "Stadlergasse 2 a, 93098 Mintraching",
    phone: "+49 9406 2920",
    contactEmail: "praxis@hausarztpraxis-mintraching.de",
    website: "https://www.goeczehahn.de/",
    city: "Mintraching",
    region: "Bayern",
    countryCode: "DE",
    coordinates: {lat: 48.9534, lng: 12.2401}
  },
  {
    slug: "marc-stracke-luebeck",
    berufsgruppe: "Arztpraxis",
    name: "Dr. Marc Stracke",
    practitioner: "Dr. Marc Stracke",
    city: "Lübeck",
    region: "Schleswig-Holstein",
    countryCode: "DE",
    coordinates: {lat: 53.8662844, lng: 10.7162523},
    profileAvailable: true,
    images: ["/clinics/marc-stracke/portrait.webp", "/clinics/marc-stracke/practice.webp"],
    website: "https://praxis-dr-stracke.de/",
    contactEmail: "post@praxis-dr-stracke.de",
    phone: "+49 451 4094099",
    address: "Meesenring 1, 23566 Lübeck, Deutschland"
  },
  {
    slug: "imke-frei-koenigstein",
    berufsgruppe: "unknown",
    name: "Imke Frei",
    practitioner: "Imke Frei",
    city: "Königstein im Taunus",
    region: "Hessen",
    countryCode: "DE",
    coordinates: {lat: 50.1791, lng: 8.4668}
  },
  {
    slug: "mihriban-ciftci-stuttgart",
    berufsgruppe: "Heilpraktikerpraxis",
    name: "SchönGesund",
    practitioner: "Mihriban Ciftci",
    city: "Stuttgart",
    region: "Baden-Württemberg",
    countryCode: "DE",
    coordinates: {lat: 48.8106, lng: 9.2513},
    address: "Obere Waiblinger Straße 107 a, 70374 Stuttgart",
    phone: "+49 1575 6691906",
    website: "https://www.jameda.de/mihriban-ciftci/heilpraktiker/stuttgart",
    profileAvailable: true,
    images: [
      "/clinics/mihriban-ciftci/portrait.jpg",
      "/clinics/mihriban-ciftci/interior.jpg",
      "/clinics/mihriban-ciftci/logo.jpg"
    ]
  },
  {
    slug: "marco-hartl-regensburg",
    berufsgruppe: "Arztpraxis",
    name: "ONE · Dr. Marco Hartl",
    practitioner: "Dr. Marco Hartl",
    city: "Regensburg",
    region: "Bayern",
    countryCode: "DE",
    coordinates: {lat: 49.0122461, lng: 12.0902989},
    profileAvailable: true,
    images: ["/clinics/marco-hartl/portrait.webp", "/images/editorial/platform-cell.webp"],
    website: "https://one-dr-hartl.de/",
    contactEmail: "info@one-dr-hartl.de",
    address: "Fritz-Fend-Straße 4, 93047 Regensburg, Deutschland"
  },
  {
    slug: "heidelinde-klein-appenzeller-land",
    berufsgruppe: "Arztpraxis",
    name: "Health Point Dr. Klein AG",
    practitioner: "Dr. Heidelinde Klein",
    city: "Niederteufen",
    region: "Appenzell Ausserrhoden",
    countryCode: "CH",
    profileAvailable: true,
    coordinates: {lat: 47.3956718, lng: 9.3655109},
    summary: "Integrative Medizin, Bionic Cell Therapy und individuelle Diagnostik im Appenzellerland.",
    images: ["/clinics/health-point/portrait.webp", "/clinics/health-point/reception.webp", "/clinics/health-point/team.webp"],
    website: "https://www.healthpointag.ch",
    contactEmail: "info@healthpointag.ch",
    phone: "+41 71 840 03 46",
    address: "Rütihofstrasse 1, 9052 Niederteufen, Schweiz"
  },
  {
    slug: "medivium-stuttgart",
    berufsgruppe: "Heilpraktikerpraxis",
    name: "MEDIVIUM",
    practitioner: "Enrico Thiele",
    city: "Stuttgart",
    region: "Baden-Württemberg",
    countryCode: "DE",
    profileAvailable: true,
    coordinates: {lat: 48.7448, lng: 9.2317},
    summary: "Heilpraktikerpraxis für persönliche Beratung und individuell ausgewählte Diagnostik.",
    intro: "Persönliche Termine bei Heilpraktiker Enrico Thiele in Stuttgart.",
    images: [
      "/images/editorial/platform-cell.webp",
      "/clinics/medivium/enrico-thiele.webp",
      "/clinics/medivium/logo.png"
    ],
    website: "https://www.medivium.de",
    contactEmail: "info@medivium.de",
    phone: "+49 711 1622244",
    address: "Kirchheimer Straße 42, 70619 Stuttgart, Deutschland"
  },
  {
    slug: "maja-koebel-aink-luebeck",
    berufsgruppe: "Arztpraxis",
    name: "Dr. Maja Köbel-Aink",
    practitioner: "Dr. Maja Köbel-Aink · Fachärztin für MKG-Chirurgie und Anästhesie",
    city: "Lübeck",
    region: "Schleswig-Holstein",
    countryCode: "DE",
    profileAvailable: true,
    coordinates: {lat: 53.8634, lng: 10.6675},
    summary: "Mund-, Kiefer- und Gesichtschirurgie mit biologischen Konzepten, Implantologie und regenerativer PRGF-Behandlung.",
    images: [
      "/clinics/maja-koebel-aink/portrait-hd.png",
      "/clinics/maja-koebel-aink/team-hd.png",
      "/clinics/maja-koebel-aink/prgf-hd.png"
    ],
    website: "https://kieferchirurgie-luebeck.de/",
    phone: "+49 451 899 3272",
    address: "Hansestraße 43 A, 23558 Lübeck, Deutschland"
  },
  {
    slug: "lars-gienger-bretten",
    berufsgruppe: "Heilpraktikerpraxis",
    name: "CURAPRAX",
    practitioner: "Lars Gienger · Heilpraktiker, Osteopath und Physiotherapeut",
    city: "Bretten",
    region: "Baden-Württemberg",
    countryCode: "DE",
    profileAvailable: true,
    coordinates: {lat: 49.0369, lng: 8.7062},
    summary: "Naturheilkunde, funktionelle Medizin, Osteopathie und Physiotherapie mit strukturierter Diagnostik und individueller Behandlungsplanung.",
    intro: "Lars Gienger verbindet bei CURAPRAX über 20 Jahre praktische Erfahrung mit präziser Diagnostik, moderner Prävention und einem klar strukturierten Vorgehen.",
    images: [
      "/clinics/lars-gienger/lars-gienger.jpeg",
      "/clinics/lars-gienger/reception.jpeg",
      "/images/editorial/platform-cell.webp",
      "/clinics/lars-gienger/treatment-room.jpeg"
    ],
    website: "https://www.curaprax.de",
    contactEmail: "curaprax@gmx.de",
    phone: "+49 7252 900 88 74",
    address: "Bahnhofstraße 24, 75015 Bretten, Deutschland"
  },
  {
    slug: "boguslaw-nikiciuk-neuruppin",
    berufsgruppe: "Arztpraxis",
    name: "Praxis für Rheumatologie Boguslaw Krystian Nikiciuk",
    practitioner: "Boguslaw Krystian Nikiciuk · Facharzt für Innere Medizin und Rheumatologie",
    city: "Neuruppin",
    region: "Brandenburg",
    countryCode: "DE",
    profileAvailable: true,
    coordinates: {lat: 52.9244, lng: 12.8066},
    summary: "Internistische Facharztpraxis für die Diagnostik und Behandlung entzündlich-rheumatischer Erkrankungen in allen Stadien.",
    intro: "Boguslaw Krystian Nikiciuk und sein Team verbinden rheumatologische Frühdiagnostik mit individuell abgestimmter, leitlinienorientierter Behandlung und kontinuierlicher Betreuung.",
    images: [
      "/clinics/nikiciuk/portrait.jpg",
      "/clinics/nikiciuk/cell-mitochondria.png",
      "/clinics/nikiciuk/cell-receptors.png",
      "/clinics/nikiciuk/logo.png"
    ],
    website: "https://rheumatologie-neuruppin.de/",
    contactEmail: "praxis@rheumatologie-neuruppin.de",
    phone: "+49 3391 40 45 882",
    address: "An der Seepromenade 24, 16816 Neuruppin, Deutschland"
  },
  {
    slug: "hopmann-maak-lemfoerde",
    berufsgruppe: "Zahnarztpraxis",
    name: "Zahnarztpraxis Dr. Michael Maak und Kollegen",
    practitioner: "Dr. Michael Maak · Dr. Sabine Hopmann",
    city: "Lemförde",
    region: "Niedersachsen",
    countryCode: "DE",
    profileAvailable: true,
    address: "Untere Bergstraße 12, 49448 Lemförde, Deutschland",
    phone: "+49 5443 374",
    contactEmail: "info@hopmann-maak.de",
    coordinates: {lat: 52.4657, lng: 8.3768},
    website: "https://www.hopmann-maak.de/"
  },
  {
    slug: "res-vitalis-tegernsee",
    berufsgruppe: "Heilpraktikerpraxis",
    name: "ResVitalis",
    practitioner: "Dr. rer. nat. Anke Stockhausen · Apothekerin und Heilpraktikerin",
    city: "Tegernsee",
    region: "Bayern",
    countryCode: "DE",
    listingOnly: true,
    coordinates: {lat: 47.7098, lng: 11.7582},
    website: "https://res-vitalis.de/"
  },
  {
    slug: "dres-neumeyer-eschlkam",
    berufsgruppe: "Zahnarztpraxis",
    name: "Gemeinschaftspraxis Dr. Neumeyer & Partner",
    practitioner: "Dr. Stefan Neumeyer · Dr. Stefanie Neumeyer-Wühr",
    city: "Eschlkam",
    region: "Bayern",
    countryCode: "DE",
    coordinates: {lat: 49.2983, lng: 12.9157},
    profileAvailable: true,
    address: "Leminger Straße 10, 93458 Eschlkam",
    phone: "+49 9948 9409-0",
    contactEmail: "empfang@dres-neumeyer.de",
    website: "https://www.dres-neumeyer.de/"
  },
  {
    slug: "claudia-curth-hamburg",
    berufsgruppe: "Arztpraxis",
    name: "Praxis für Ganzheitliche Medizin",
    practitioner: "Claudia Curth · Fachärztin für Allgemeinmedizin und Naturheilverfahren",
    city: "Hamburg",
    region: "Hamburg",
    countryCode: "DE",
    listingOnly: true,
    coordinates: {lat: 53.653, lng: 10.112},
    website: "https://www.ganzheitliche-medizin-hamburg-curth.de/"
  },
  {
    slug: "matthias-salewski-koeln",
    berufsgruppe: "Arztpraxis",
    name: "Internistische Hausarztpraxis am Dom",
    practitioner: "Matthias Salewski · Facharzt für Innere Medizin und Nephrologie",
    city: "Köln",
    region: "Nordrhein-Westfalen",
    countryCode: "DE",
    listingOnly: true,
    coordinates: {lat: 50.9413, lng: 6.9583},
    website: "https://www.internist-am-dom.de/home"
  },
  {
    slug: "elena-bucur-karlsruhe",
    berufsgruppe: "Zahnarztpraxis",
    name: "Praxisklinik Bucur",
    practitioner: "Doctor medic Elena Bucur · Zahnärztin, Implantologie und zahnärztliche Chirurgie",
    city: "Karlsruhe",
    region: "Baden-Württemberg",
    countryCode: "DE",
    profileAvailable: true,
    coordinates: {lat: 48.9722, lng: 8.4044},
    website: "https://www.praxisklinik-bucur.de/",
    phone: "+49 721 95 79 280",
    contactEmail: "info@praxisklinik-bucur.de",
    address: "Nikolaus-Lenau-Str. 11, 76199 Karlsruhe, Deutschland",
    images: ["/clinics/bucur/portrait.webp", "/clinics/bucur/reception.webp"]
  }
];

// Keep all partners visible; omit unconfirmed professional labels in the UI.
export const clinics = clinicDirectory;

export function getClinic(slug: string) {
  return clinics.find((clinic) => clinic.slug === slug);
}

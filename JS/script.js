
    //PJESA E TE DHENAVE KRYESORE
const JOBS = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "Gjirafa",
    city: "Prishtinë",
    category: "IT",
    type: "Full-time",
    pay: 1200,
    posted: "para 1 dite",
    desc: "Ndërto ndërfaqe moderne me HTML, CSS, JavaScript dhe React.",
    req: ["Njohuri të mira të JavaScript", "Përvojë me React", "Git dhe GitHub"]
  },
  {
    id: 2,
    title: "Marketing Specialist",
    company: "Raiffeisen",
    city: "Prizren",
    category: "Marketing",
    type: "Full-time",
    pay: 900,
    posted: "para 3 ditësh",
    desc: "Menaxho fushata dixhitale dhe rrjetet sociale.",
    req: ["Përvojë 2 vjet në marketing", "Shqipe dhe anglisht", "Njohje e Google Analytics"]
  },
  {
    id: 3,
    title: "Praktikë në Financë",
    company: "BKT",
    city: "Prishtinë",
    category: "Financë",
    type: "Praktikë",
    pay: 350,
    posted: "para 5 ditësh",
    desc: "Mbështet ekipin e financës në raporte mujore.",
    req: ["Student i vitit të fundit", "Excel i mirë", "Shkathtësi komunikimi"]
  },
  {
    id: 4,
    title: "Shitës",
    company: "Neptun",
    city: "Pejë",
    category: "Shitje",
    type: "Part-time",
    pay: 500,
    posted: "para 2 ditësh",
    desc: "Ndihmo klientët dhe menaxho shitjet në dyqan.",
    req: ["Komunikim i mirë", "Orar fleksibil"]
  },
  {
    id: 5,
    title: "Backend Developer",
    company: "Kodelabs",
    city: "Prishtinë",
    category: "IT",
    type: "Full-time",
    pay: 1500,
    posted: "para 7 ditësh",
    desc: "Zhvillo API dhe baza të dhënash për produkte web.",
    req: ["Node.js ose PHP", "SQL", "REST API"]
  },
  {
    id: 6,
    title: "UI/UX Designer",
    company: "Sunrise Studio",
    city: "Gjakovë",
    category: "IT",
    type: "Part-time",
    pay: 700,
    posted: "para 4 ditësh",
    desc: "Dizajno prototipe në Figma dhe përmirëso përvojën e përdoruesit.",
    req: ["Figma", "Portfolio", "Kuptim i dizajnit"]
  },
  {
    id: 7,
    title: "Kontabilist i Ri",
    company: "Theranda Invest",
    city: "Suharekë",
    category: "Kontabilitet",
    type: "Full-time",
    pay: 850,
    posted: "para 2 ditësh",
    desc: "Përgatitja e faturave, regjistrimeve ditore dhe raporteve fiskale.",
    req: ["Diplomë në ekonomi ose kontabilitet", "MS Excel", "Njohuri të legjislacionit tatimor"]
  },
  {
    id: 8,
    title: "Operator Prodhimi",
    company: "Suhareka Plast",
    city: "Suharekë",
    category: "Prodhim",
    type: "Full-time",
    pay: 650,
    posted: "para 6 ditësh",
    desc: "Mbikëqyrja e linjës së prodhimit dhe kontrolli bazë i cilësisë.",
    req: ["Përvojë pune në prodhim", "Përpikëri dhe disiplinë", "Gatishmëri për turne"]
  },
  {
    id: 9,
    title: "Menaxher Shitjesh Rajonale",
    company: "AgroSuhareka",
    city: "Suharekë",
    category: "Shitje",
    type: "Full-time",
    pay: 1100,
    posted: "para 3 ditësh",
    desc: "Zgjerimi i rrjetit të klientëve dhe koordinimi i agjentëve në terren.",
    req: ["Përvojë në shitje B2B", "Patentë shoferi (Kategoria B)", "Aftësi negociuese"]
  },
  {
    id: 10,
    title: "Teknik Rrjetesh dhe IT",
    company: "Dukagjini Net",
    city: "Ferizaj",
    category: "IT",
    type: "Full-time",
    pay: 950,
    posted: "para 5 ditësh",
    desc: "Mirëmbajtja e rrjeteve, pajisjeve dhe mbështetje teknike për klientë.",
    req: ["Njohuri bazë TCP/IP dhe rrjete", "Zgjidhje e shpejtë e problemeve", "Anglisht teknike"]
  },
  {
    id: 11,
    title: "Infermier/e",
    company: "Poliklinika Jetë",
    city: "Gjilan",
    category: "Shëndetësi",
    type: "Full-time",
    pay: 800,
    posted: "para 1 dite",
    desc: "Kujdesi ndaj pacientëve, asistenca mjekësore dhe mbajtja e evidencës.",
    req: ["Licencë valide", "Empati dhe qetësi", "Punë në ekip"]
  },
  {
    id: 12,
    title: "Asistent Administrativ",
    company: "Logistika KS",
    city: "Mitrovicë",
    category: "Administratë",
    type: "Part-time",
    pay: 450,
    posted: "para 6 ditësh",
    desc: "Arkivimi i dokumentacionit, komunikimi me palët dhe koordinimi i zyrës.",
    req: ["Organizim i mirë", "Word dhe Excel", "Shkathtësi të shkruari"]
  },
  {
    id: 13,
    title: "Inxhinier Ndërtimtarie",
    company: "Besa Build",
    city: "Prizren",
    category: "Ndërtimtari",
    type: "Full-time",
    pay: 1400,
    posted: "para 4 ditësh",
    desc: "Mbikëqyrja e punimeve në kantier, matjet dhe zbatimi i projekteve.",
    req: ["Diplomë në ndërtimtari", "Lexim i planeve teknike", "Përvojë në kantier"]
  }
];

const CITIES = [
  "Deçan", "Dragash", "Ferizaj", "Fushë Kosovë", "Gjakovë", "Gjilan", "Gllogoc (Drenas)",
  "Hani i Elezit", "Istog", "Junik", "Kaçanik", "Kamenicë", "Klinë", "Lipjan",
  "Malishevë", "Mitrovicë", "Novobërdë", "Obiliq", "Pejë", "Podujevë", "Prishtinë",
  "Prizren", "Rahovec", "Shtime", "Shtërpcë", "Skenderaj", "Suharekë", "Viti", "Vushtrri"
];

const CATEGORIES = [
  "IT",
  "Marketing",
  "Financë",
  "Shitje",
  "Dizajn",
  "Kontabilitet",
  "Inxhinieri",
  "Shëndetësi",
  "Arsim",
  "Gastronomi & Hoteleri",
  "Ndërtimtari",
  "Transport",
  "Burime Njerëzore (HR)",
  "Juridik",
  "Arkitekturë",
  "Administratë",
  "Prodhim",
  "Siguri",
  "Të tjera"
];

const mine = JSON.parse(localStorage.getItem("myJobs")) || [];
const jobs = [];
for (const job of JOBS) {
  jobs.push(job);
}
for (const job of mine) {
  jobs.push(job);
}let saved = JSON.parse(localStorage.getItem("saved")) || [];

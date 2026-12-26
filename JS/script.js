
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
//Funksionet

function createCard(job) {
  const card = document.createElement("article");
  card.className = "job";

  const title = document.createElement("h3");
  title.textContent = job.title;

  const meta = document.createElement("p");
  meta.className = "meta";
  meta.textContent = `${job.company} · ${job.city} · ${job.posted}`;

  const catTag = document.createElement("span");
  catTag.className = "tag";
  catTag.textContent = job.category;

  const typeTag = document.createElement("span");
  typeTag.className = "tag";
  typeTag.textContent = job.type;

  const payTag = document.createElement("span");
  payTag.className = "tag";
  payTag.textContent = `${job.pay} €`;

  const desc = document.createElement("p");
  desc.textContent = job.desc;

  const link = document.createElement("a");
  link.href = "job-details.html";
  link.className = "btn ghost";
  link.textContent = "Shiko detajet";
  link.addEventListener("click", function () {
    localStorage.setItem("selectedJob", String(job.id));
  });

  card.append(title, meta, catTag, typeTag, payTag, desc, link);
  return card;
}

function showJobs(selector, list) {
  const container = document.querySelector(selector);
  if (!container) return;

  container.innerHTML = "";
  if (list.length === 0) {
    container.textContent = "Asnjë punë për t'u shfaqur.";
    return;
  }

  for (const job of list) {
    container.appendChild(createCard(job));
  }
}

function uniqueValues(key) {
  const values = [];
  for (const job of jobs) {
    if (!values.includes(job[key])) {
      values.push(job[key]);
    }
  }
  return values;
}

function fillSelect(select, values) {
  if (!select) return;
  for (const value of values) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  }
}

function showMessage(text, success) {
  const message = document.querySelector("#formMessage");
  if (!message) return;

  message.textContent = text;
  message.className = success ? "success" : "error";
}

function findSelectedJob() {
  const rawId = localStorage.getItem("selectedJob");
  if (!rawId) return undefined;
  const id = Number(rawId);
  return jobs.find(function (item) {
    return item.id === id;
  });
}

function nextJobId() {
  let maxId = 0;
  for (const job of jobs) {
    if (job.id > maxId) maxId = job.id;
  }
  return maxId + 1;
}

const menuBtn = document.querySelector("#menuBtn");
if (menuBtn) {
  menuBtn.addEventListener("click", function () {
    const menu = document.querySelector("#menu");
    if (menu) {
      menu.classList.toggle("open");
    }
  });
}
if (document.querySelector("#postForm")) {
  const form = document.querySelector("#postForm");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const title = document.querySelector("#title").value.trim();
    const company = document.querySelector("#company").value.trim();
    const city = document.querySelector("#city").value.trim();
    const category = document.querySelector("#category").value;
    const type = document.querySelector("#type").value;
    const pay = Number(document.querySelector("#pay").value);
    const desc = document.querySelector("#desc").value.trim();

    if (title === "" || company === "" || city === "" || category === "" || desc === "") {
      showMessage("Plotëso të gjitha fushat.", false);
      return;
    }
    if (Number.isNaN(pay) || pay <= 0) {
      showMessage("Paga duhet të jetë më e madhe se 0.", false);
      return;
    }
    if (desc.length < 20) {
      showMessage("Përshkrimi duhet të ketë së paku 20 karaktere.", false);
      return;
    }

    const newJob = {
      id: nextJobId(),
      title: title,
      company: company,
      city: city,
      category: category,
      type: type,
      pay: pay,
      posted: "sot",
      desc: desc,
      req: ["Shih përshkrimin e punës"]
    };

    mine.push(newJob);
    jobs.push(newJob);
    localStorage.setItem("myJobs", JSON.stringify(mine));

    showMessage("Puna u postua! Shikoje te faqja Punët.", true);
    form.reset();
  });
}
if ( document.querySelector( "#latestJobs" )) {
  const statJobs = document. querySelector ( "#statJobs" );
  const statCompanies = document. querySelector ( "#statCompanies" );
  const statCities = document. querySelector ( "#statCities" );

  if (statJobs) statJobs.textContent = jobs. length ;
  if (statCompanies) statCompanies.textContent = uniqueValues ( "company" ). length ;
  if (statCities) statCities.textContent = uniqueValues ( "city" ). length ;

  showJobs ( "#latestJobs" , jobs . slice ( 0 , 3 ));

  const heroSearch = document. querySelector ( "#heroSearch" );
  if (heroSearch) {
 heroSearch. addEventListener ( "submit" , function ( event ) {
 event.preventDefault () ;
      const qInput = document. querySelector ( "#q" );
      const queryValue = qInput ? qInput.value.trim() : "" ;
      if (queryValue === "" ) {
        return ;
 }
 localStorage. setItem ( "searchText" , queryValue );
 window.location.href = "jobs.html" ;
 });
 }
 }
if (document.querySelector("#jobList")) {
  const citySelect = document.querySelector("#fcity");
  const categorySelect = document.querySelector("#fcat");
  const typeSelect = document.querySelector("#ftype");
  const searchInput = document.querySelector("#fq");
  const resultCount = document.querySelector("#resultCount");

  fillSelect(citySelect, CITIES);
  fillSelect(categorySelect, CATEGORIES);

  const searchText = localStorage.getItem("searchText");
  if (searchText && searchInput) {
    searchInput.value = searchText;
  }
  localStorage.removeItem("searchText");

  function renderJobs() {
    const text = searchInput ? searchInput.value.trim().toLowerCase() : "";
    const city = citySelect ? citySelect.value : "";
    const category = categorySelect ? categorySelect.value : "";
    const type = typeSelect ? typeSelect.value : "";

    const list = jobs.filter(function (job) {
      const found = (job.title + " " + job.company).toLowerCase().includes(text);
      return (
        found &&
        (city === "" || job.city === city) &&
        (category === "" || job.category === category) &&
        (type === "" || job.type === type)
      );
    });

    if (resultCount) {
      resultCount.textContent = `${list.length} punë të gjetura.`;
    }

    showJobs("#jobList", list);
    showJobs(
      "#savedList",
      jobs.filter(function (job) {
        return saved.includes(job.id);
      })
    );
  }

  const filters = document.querySelector("#filters");
  if (filters) {
    filters.addEventListener("input", renderJobs);
    filters.addEventListener("change", renderJobs);
    filters.addEventListener("submit", function (event) {
      event.preventDefault();
    });
  }

  renderJobs();
}
//6. DETAJET E PUNËS (job-details.html)
if (document.querySelector("#jobTitle")) {
  const job = findSelectedJob();
  const titleEl = document.querySelector("#jobTitle");

  if (!job) {
    titleEl.textContent = "Puna nuk u gjet.";
  } else {
    titleEl.textContent = job.title;

    const metaEl = document.querySelector("#jobMeta");
    if (metaEl) {
      metaEl.textContent = `${job.company} · ${job.city} · ${job.category} · ${job.type} · ${job.pay} €`;
    }

    const descEl = document.querySelector("#jobDesc");
    if (descEl) {
      descEl.textContent = job.desc;
    }

    const reqList = document.querySelector("#reqList");
    if (reqList) {
      reqList.innerHTML = "";
      for (const requirement of job.req) {
        const item = document.createElement("li");
        item.textContent = requirement;
        reqList.appendChild(item);
      }
    }

    const saveBtn = document.querySelector("#saveBtn");
    function updateSaveButton() {
      if (!saveBtn) return;
      saveBtn.textContent = saved.includes(job.id)
        ? "Hiq nga të ruajturat"
        : "Ruaj punën";
    }

    if (saveBtn) {
      saveBtn.addEventListener("click", function () {
        if (saved.includes(job.id)) {
          saved = saved.filter(function (id) {
            return id !== job.id;
          });
        } else {
          saved.push(job.id);
        }
        localStorage.setItem("saved", JSON.stringify(saved));
        updateSaveButton();
      });
      updateSaveButton();
    }
  }
}
// ==================== 7. APLIKIMI (apply.html) ====================
if (document.querySelector("#applyForm")) {
  const form = document.querySelector("#applyForm");
  const tableBody = document.querySelector("#appsBody");
  const jobNameEl = document.querySelector("#jobName");
  const job = findSelectedJob();
  let applications = JSON.parse(localStorage.getItem("applications")) || [];

  if (jobNameEl) {
    jobNameEl.textContent = !job
      ? "Zgjidh një punë nga lista për të aplikuar."
      : `Po aplikon për: ${job.title} (${job.company})`;
  }

  function showApplications() {
    if (!tableBody) return;
    tableBody.innerHTML = "";

    for (const application of applications) {
      const row = document.createElement("tr");
      const values = [application.job, application.name, application.email];
      for (const value of values) {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
      }
      tableBody.appendChild(row);
    }
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const phone = document.querySelector("#phone").value.trim();
    const expRaw = document.querySelector("#exp").value.trim();
    const exp = Number(expRaw);
    const msg = document.querySelector("#msg").value.trim();

    if (name === "" || email === "" || phone === "" || expRaw === "" || msg === "") {
      showMessage("Plotëso të gjitha fushat.", false);
      return;
    }
    if (phone.length < 8) {
      showMessage("Numri i telefonit është shumë i shkurtër.", false);
      return;
    }
    if (Number.isNaN(exp) || exp < 0 || exp > 40) {
      showMessage("Përvoja duhet të jetë nga 0 deri në 40 vjet.", false);
      return;
    }
    if (msg.length < 30) {
      showMessage("Letra duhet të ketë së paku 30 karaktere.", false);
      return;
    }

    const jobTitle = job ? job.title : "Aplikim i përgjithshëm";
    applications.push({
      job: jobTitle,
      name: name,
      email: email,
      phone: phone,
      exp: exp,
      msg: msg
    });
    localStorage.setItem("applications", JSON.stringify(applications));

    showMessage("Aplikimi u dërgua me sukses!", true);
    form.reset();
    showApplications();
  });

  showApplications();
}

//  9. PJESA JQUERY
$(function () {
  if ($("#jobDetail").length && $("#jobTitle").text() !== "Puna nuk u gjet.") {
    $("#jobDetail").hide().fadeIn(500);
    $("#toggleReq").on("click", function () {
      $("#reqList").slideToggle(250);
    });
  }
});

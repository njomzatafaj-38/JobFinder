import { useState } from "react";
import JOBS from "./data";
import Navbar from "./components/Navbar";
import Stats from "./components/Stats";
import JobCard from "./components/JobCard";
import Footer from "./components/Footer";

function App() {
  const [text, setText] = useState("");
  const [search, setSearch] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setSearch(text);
  }

  const results = JOBS.filter((job) =>
    (job.title + " " + job.city).toLowerCase().includes(search.toLowerCase())
  );
  const shown = search === "" ? JOBS.slice(0, 3) : results;

  return (
    <>
      <Navbar />
      <main>
        <section id="hero">
          <h1>Puna e radhës fillon këtu</h1>
          <p>Kërko sipas pozitës ose qytetit dhe apliko në pak minuta.</p>
          <form id="heroSearch" onSubmit={handleSubmit}>
            <input
              type="search"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="p.sh. Frontend Developer"
            />
            <button className="btn" type="submit">Kërko punë</button>
          </form>
        </section>

        <Stats jobs={JOBS} />

        <section>
          <h2>{search === "" ? "Punët e fundit" : "Rezultatet e kërkimit"}</h2>
          {shown.length === 0 && <p>Asnjë punë për t'u shfaqur.</p>}
          <div className="grid">
            {shown.map((job) => (
              <JobCard
                key={job.id}
                title={job.title}
                company={job.company}
                city={job.city}
                posted={job.posted}
                category={job.category}
                type={job.type}
                pay={job.pay}
                desc={job.desc}
              />
            ))}
          </div>
        </section>

        <section>
          <h2>Pse JobFinder?</h2>
          <ul>
            <li>Filtra të shpejtë sipas qytetit dhe llojit të kontratës</li>
            <li>Ruaj punët që të pëlqejnë dhe kthehu më vonë</li>
            <li>Apliko drejtpërdrejt pa regjistrim të gjatë</li>
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default App;
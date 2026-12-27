import { useState } from "react";

function JobCard({ title, company, city, posted, category, type, pay, desc }) {
  const [showDesc, setShowDesc] = useState(false);

  return (
    <article className="job">
      <h3>{title}</h3>
      <p className="meta">{company} · {city} · {posted}</p>
      <span className="tag">{category}</span>
      <span className="tag">{type}</span>
      <span className="tag">{pay} €</span>
      {showDesc && <p>{desc}</p>}
      <button className="btn ghost" type="button" onClick={() => setShowDesc(!showDesc)}>
        {showDesc ? "Fshih detajet" : "Shiko detajet"}
      </button>
    </article>
  );
}

export default JobCard;

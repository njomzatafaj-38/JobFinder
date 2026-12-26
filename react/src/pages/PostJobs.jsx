import { useState } from "react";
import data from "../data";

function PostJob({ onAdd }) {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [city, setCity] = useState("");
  const [category, setCategory] = useState("");
  const [type, setType] = useState("Full-time");
  const [pay, setPay] = useState("");
  const [desc, setDesc] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSuccess(false);

    if (!title.trim() || !company.trim() || !city.trim() || !category || !desc.trim()) {
      setMessage("Plotëso të gjitha fushat.");
    } else if (!(Number(pay) > 0)) {
      setMessage("Paga duhet të jetë më e madhe se 0.");
    } else if (desc.trim().length < 20) {
      setMessage("Përshkrimi duhet të ketë së paku 20 karaktere.");
    } else {
      onAdd({
        title: title.trim(), company: company.trim(), city: city.trim(), category: category,
        type: type, pay: Number(pay), desc: desc.trim(), posted: "sot", req: ["Shih përshkrimin e punës"]
      });
      setSuccess(true);
      setMessage("Puna u postua! Shikoje te faqja Punët.");
      setTitle("");
      setCompany("");
      setCity("");
      setCategory("");
      setType("Full-time");
      setPay("");
      setDesc("");
    }
  }

  return (
    <>
      <h1>Posto një vend pune</h1>
      <form id="postForm" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Titulli</label>
          <input id="title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div>
        <div>
          <label htmlFor="company">Kompania</label>
          <input id="company" type="text" value={company} onChange={(e) => setCompany(e.target.value)} required />
        </div>
        <div>
          <label htmlFor="city">Qyteti</label>
          <input id="city" type="text" value={city} onChange={(e) => setCity(e.target.value)} required />
        </div>
        <div>
          <label htmlFor="category">Kategoria</label>
          <select id="category" value={category} onChange={(e) => setCategory(e.target.value)} required>
            <option value="">Zgjidh kategorinë</option>
            {data.CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="type">Kontrata</label>
          <select id="type" value={type} onChange={(e) => setType(e.target.value)} required>
            <option>Full-time</option>
            <option>Part-time</option>
            <option>Praktikë</option>
          </select>
        </div>
        <div>
          <label htmlFor="pay">Paga mujore (€)</label>
          <input id="pay" type="number" min="1" value={pay} onChange={(e) => setPay(e.target.value)} required />
        </div>
        <div>
          <label htmlFor="desc">Përshkrimi (min. 20 karaktere)</label>
          <textarea id="desc" rows="4" value={desc} onChange={(e) => setDesc(e.target.value)} required />
        </div>
        <button className="btn" type="submit">Posto punën</button>
        <p className={success ? "success" : "error"}>{message}</p>
      </form>
    </>
  );
}

export default PostJob;

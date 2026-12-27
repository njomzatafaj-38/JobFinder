import { useState } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header>
      <a href="/">JobFinder</a>
      <button id="menuBtn" type="button" onClick={() => setOpen(!open)}>Menu</button>
      <nav>
        <ul id="menu" className={open ? "open" : ""}>
          <li><a href="/" className="active">Kreu</a></li>
          <li><a href="/jobs.html">Punët</a></li>
          <li><a href="/job-details.html">Detajet</a></li>
          <li><a href="/post-job.html">Posto punë</a></li>
          <li><a href="/apply.html">Apliko</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;

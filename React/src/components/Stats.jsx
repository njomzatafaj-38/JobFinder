function Stats({ jobs }) {
  const companies = jobs.map((job) => job.company);
  const cities = jobs.map((job) => job.city);

  const uniqueCompanies = companies.filter((c, index) => companies.indexOf(c) === index);
  const uniqueCities = cities.filter((c, index) => cities.indexOf(c) === index);

  return (
    <section id="stats">
      <div><strong>{jobs.length}</strong><span>Vende pune</span></div>
      <div><strong>{uniqueCompanies.length}</strong><span>Kompani</span></div>
      <div><strong>{uniqueCities.length}</strong><span>Qytete</span></div>
    </section>
  );
}

export default Stats;

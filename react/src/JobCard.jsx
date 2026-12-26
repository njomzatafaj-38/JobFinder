function JobCard({ job, onSelect }) {
  return (
    <article className="job">
      <h3>{job.title}</h3>
      <p className="meta">{job.company} · {job.city} · {job.posted}</p>
      <span className="tag">{job.category}</span>
      <span className="tag">{job.type}</span>
      <span className="tag">{job.pay} €</span>
      <p>{job.desc}</p>
      <a href="#" className="btn ghost" onClick={() => onSelect(job.id)}>Shiko detajet</a>
    </article>
  );
}

export default JobCard;

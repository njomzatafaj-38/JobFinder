import JobCard from "./JobCard";

function JobList({ jobs, onSelect }) {
  if (jobs.length === 0) return <p>Asnjë punë për t'u shfaqur.</p>;

  return (
    <div className="grid">
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} onSelect={onSelect} />
      ))}
    </div>
  );
}

export default JobList;

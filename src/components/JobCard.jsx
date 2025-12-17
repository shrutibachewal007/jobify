/*import { Link } from "react-router-dom";

export default function JobCard({ title, company, location, date }) {
  return (
    <div className="job-card">
      <h3>{title}</h3>
      <p>Company: {company}</p>
      <p>Location: {location}</p>
      <p>Date: {date}</p>

      <Link to="/apply">
        <button className="apply-btn">Apply Now</button>
      </Link>
    </div>
  );
}
*/
////////////////////////////////////////////////////////////////////
/*export default function JobCard({ job }) {
  return (
    <div className="job-card">
      <h3>{job.title}</h3>
      <p><strong>Company:</strong> {job.company}</p>
      <p><strong>Category:</strong> {job.category}</p>
      <p><strong>Skill:</strong> {job.skill}</p>
      <p><strong>Location:</strong> {job.location}</p>
      <button>Apply</button>
    </div>
  );
}
*/
///////////////////////////////////////////////////////////////////////////
import { Link } from "react-router-dom";

export default function JobCard({
  title,
  company,
  location,
  category,
  skill,
  trending
}) {
  return (
    <div className="job-card">
      {trending && <span className="badge">Trending</span>}

      <h3>{title}</h3>
      <p><strong>Company:</strong> {company}</p>
      <p><strong>Location:</strong> {location}</p>
      <p><strong>Category:</strong> {category}</p>
      <p><strong>Skill:</strong> {skill}</p>

      <Link to="/apply">
        <button className="apply-btn">Apply Now</button>
      </Link>
    </div>
  );
}


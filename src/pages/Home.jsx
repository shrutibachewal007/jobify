/*import JobCard from "../components/JobCard";

export default function Home() {
  return (
    <section className="home">
      <div className="hero">
        <h1>Find Your Dream Job with <span>Jobify</span></h1>
        <p>Explore thousands of jobs from top companies around the world.</p>
      </div>

      <div className="jobs-section">
        <h2>Featured Jobs</h2>
        <div className="job-cards">
          <JobCard title="Frontend Developer" company="TechWave" location="Remote" />
          <JobCard title="Backend Engineer" company="CodeCraft" location="Bangalore" />
          <JobCard title="UI/UX Designer" company="Pixel Labs" location="Hyderabad" />
        </div>
      </div>
    </section>
  );
}
*/

/*
export default function Home() {
  return (
    <section className="home">
      <div className="hero">
        <h1>Find Your Dream Job with <span>Jobify</span></h1>
        <p>Search, filter, sort, and apply to top jobs across India.</p>

        <a href="/jobs" className="hero-btn">
          Browse Jobs
        </a>
      </div>

      <div className="features">
        <div className="feature-card">
          <h3>🔍 Smart Search</h3>
          <p>Fast, debounced search with instant job results.</p>
        </div>

        <div className="feature-card">
          <h3>⚙️ Filters & Sorting</h3>
          <p>Find your job by role, location, and relevance.</p>
        </div>

        <div className="feature-card">
          <h3>📝 Easy Apply</h3>
          <p>Apply quickly with simple forms.</p>
        </div>

        <div className="feature-card">
          <h3>🌙 Theme Toggle</h3>
          <p>Switch between light & dark mode anytime.</p>
        </div>
      </div>
    </section>
  );
}
  */

///////////////////////////////////////////////////////////////////////////////
import { Link } from "react-router-dom";
import companies from "../data/companies";

export default function Home() {
  /*const featuredCompanies = [
    "Google", "Amazon", "Microsoft", "IBM", "Infosys",
    "TCS", "Deloitte", "Accenture", "Flipkart", "PwC"
  ];*/

  const popularCategories = [
    "IT", "Data", "Design", "Marketing", "Finance",
    "HR", "Education", "Healthcare", "Sales", "Government"
  ];

  const trendingSkills = [
    "React", "Python", "AWS", "Machine Learning",
    "Figma", "SEO", "Finance Modeling", "Recruitment",
    "Teaching", "Cloud"
  ];

  const trendingJobs = [
    "React Developer",
    "Data Scientist",
    "UI/UX Designer",
    "AI Engineer",
    "DevOps Engineer"
  ];

  return (
    <section className="home-page">

      {/* HERO */}
      <div className="hero">
        <h1>Find Your Dream Job with <span>Jobify</span></h1>
        <p>Discover verified job opportunities across IT, Non-IT, and emerging domains —
          all in one smart platform.</p>
        <Link to="/jobs">
          <button className="primary-btn">Browse Jobs</button>
        </Link>
      </div>

      {/* HOW IT WORKS */}
      <div className="how-it-works">
        <h2>How Jobify Works</h2>
        <div className="steps">
          <div>🔍 Search Jobs</div>
          <div>📝 Apply Online</div>
          <div>🎯 Get Hired</div>
        </div>
      </div>

      
      {/* FEATURED COMPANIES */}
      <div className="section">
        <h2>Featured Companies</h2>

        <div className="company-logos">
          {companies.map((company, i) => (
            <div key={i} className="company-card">
              <img src={company.logo} alt={company.name} />
              <span>{company.name}</span>
            </div>
          ))}
        </div>
      </div>


      {/* POPULAR CATEGORIES */}
      <div className="section">
        <h2>Popular Categories</h2>
        <div className="grid">
          {popularCategories.map((cat, i) => (
            <div key={i} className="chip">{cat}</div>
          ))}
        </div>
      </div>

      {/* TRENDING SKILLS */}
      <div className="section">
        <h2>Trending Skills</h2>
        <div className="grid">
          {trendingSkills.map((skill, i) => (
            <div key={i} className="chip">{skill}</div>
          ))}
        </div>
      </div>

      {/* TRENDING JOB TITLES */}
      <div className="section">
        <h2>Trending Job Titles</h2>
        <ul className="job-list">
          {trendingJobs.map((job, i) => (
            <li key={i}> {job}</li>
          ))}
        </ul>
      </div>

      {/* CTA */}
      <div className="cta">
        <h2>Ready to start your career?</h2>
        <Link to="/jobs">
          <button className="primary-btn">Find Jobs Now</button>
        </Link>
      </div>

    </section>
  );
}


/*import JobCard from "../components/JobCard";
import { useState } from "react";

export default function Jobs() {
  const [search, setSearch] = useState("");
  const [locationFilter, setLocationFilter] = useState("All");
  const [sortBy, setSortBy] = useState("none");

  const jobs = [
    { title: "React Developer", company: "Webify", location: "Chennai", date: "2025-02-01" },
    { title: "Python Developer", company: "DataVerse", location: "Remote", date: "2025-01-20" },
    { title: "Full Stack Engineer", company: "CloudWorks", location: "Delhi", date: "2025-01-10" },
    { title: "UI/UX Designer", company: "Pixel Labs", location: "Hyderabad", date: "2025-02-05" },
  ];

  // 1️⃣ Search Filter
  let filteredJobs = jobs.filter(job =>
    job.title.toLowerCase().includes(search.toLowerCase())
  );

  // 2️⃣ Location Filter
  if (locationFilter !== "All") {
    filteredJobs = filteredJobs.filter(job =>
      job.location === locationFilter
    );
  }

  // 3️⃣ Sorting Logic
  if (sortBy === "az") {
    filteredJobs.sort((a, b) => a.title.localeCompare(b.title));
  }
  if (sortBy === "za") {
    filteredJobs.sort((a, b) => b.title.localeCompare(a.title));
  }
  if (sortBy === "new") {
    filteredJobs.sort((a, b) => new Date(b.date) - new Date(a.date));
  }

  return (
    <section className="jobs-page">
      <h2>Search Jobs</h2>
*/
      {/* Controls */}
 /*     <div className="filters">
        <input
          type="text"
          placeholder="Search title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={locationFilter}
          onChange={(e) => setLocationFilter(e.target.value)}
        >
          <option>All</option>
          <option>Remote</option>
          <option>Chennai</option>
          <option>Delhi</option>
          <option>Hyderabad</option>
        </select>

        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="none">Sort</option>
          <option value="az">A-Z</option>
          <option value="za">Z-A</option>
          <option value="new">Newest</option>
        </select>
      </div>
*/
      {/* Jobs */}
 /*     <div className="job-cards">
        {filteredJobs.map((job, i) => (
          <JobCard key={i} {...job} />
        ))}
      </div>
    </section>
  );
}   
*/


/*......................................................................................................................*/


/*
import { useState, useEffect } from "react";
import JobCard from "../components/JobCard";
import Spinner from "../components/Spinner";

export default function Jobs() {
  const [search, setSearch] = useState("");
  const [locationFilter, setLocationFilter] = useState("All");
  const [sortBy, setSortBy] = useState("none");
  const [loading, setLoading] = useState(false);
  const [filteredJobs, setFilteredJobs] = useState([]);

  const jobs = [
    { title: "React Developer", company: "Webify", location: "Chennai", date: "2025-02-01" },
    { title: "Python Developer", company: "DataVerse", location: "Remote", date: "2025-01-20" },
    { title: "Full Stack Engineer", company: "CloudWorks", location: "Delhi", date: "2025-01-10" },
    { title: "UI/UX Designer", company: "Pixel Labs", location: "Hyderabad", date: "2025-02-05" },
    { title: "Frontend Developer", company: "TechNova", location: "Mumbai", date: "2025-02-08" },
    { title: "Backend Engineer", company: "CodeSmith", location: "Pune", date: "2025-01-15" },
    { title: "DevOps Engineer", company: "CloudBridge", location: "Bangalore", date: "2025-02-03" },
    { title: "Data Analyst", company: "InsightWorks", location: "Remote", date: "2025-02-07" }
  ];

  // ⭐ Debounced Search Function
  const handleSearch = debounce(() => {
    setLoading(true);

    setTimeout(() => {
      let results = [...jobs];

      // 1️⃣ SEARCH FILTER
      results = results.filter(job =>
        job.title.toLowerCase().includes(search.toLowerCase())
      );

      // 2️⃣ LOCATION FILTER
      if (locationFilter !== "All") {
        results = results.filter(job => job.location === locationFilter);
      }

      // 3️⃣ SORTING LOGIC
      if (sortBy === "az") {
        results.sort((a, b) => a.title.localeCompare(b.title));
      }
      if (sortBy === "za") {
        results.sort((a, b) => b.title.localeCompare(a.title));
      }
      if (sortBy === "new") {
        results.sort((a, b) => new Date(b.date) - new Date(a.date));
      }

      setFilteredJobs(results);
      setLoading(false);
    }, 800); // simulate API delay
  }, 400);

  // runs when: search, location, sort changes
  useEffect(() => {
    handleSearch();
  }, [search, locationFilter, sortBy]);

  return (
    <section className="jobs-page">
      <h2>Search Jobs</h2>
*/
      {/* FILTER BAR */}
 /*     <div className="filters" style={{ position: "relative" }}>
        <input
          type="text"
          placeholder="Search title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={locationFilter}
          onChange={(e) => setLocationFilter(e.target.value)}
        >
          <option>All</option>
          <option>Remote</option>
          <option>Chennai</option>
          <option>Delhi</option>
          <option>Hyderabad</option>
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="none">Sort</option>
          <option value="az">A-Z</option>
          <option value="za">Z-A</option>
          <option value="new">Newest</option>
        </select>
*/
        {/* ⭐ Spinner (only during search/filter/sort) */}
 /*       {loading && <Spinner />}
      </div>
*/
      {/* JOB CARDS */}
/*      <div className="job-cards">
        {filteredJobs.map((job, i) => (
          <JobCard key={i} {...job} />
        ))}
      </div>
    </section>
  );
}

// ⭐ Debounce Function
function debounce(func, delay) {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), delay);
  };
}
*/
//////////////////////////////////////////////////////////////////////////////////////////////

import { useState, useEffect } from "react";
import JobCard from "../components/JobCard";
import Spinner from "../components/Spinner";

export default function Jobs() {
  const [search, setSearch] = useState("");
  const [locationFilter, setLocationFilter] = useState("All");
  const [sortBy, setSortBy] = useState("none");
  const [loading, setLoading] = useState(false);
  const [filteredJobs, setFilteredJobs] = useState([]);

  // ✅ Job data (local, no jobsData.js needed)
  const jobs = [
    // IT / SOFTWARE
  { id: 1, title: "React Developer", company: "Google", location: "Bangalore", category: "IT", skill: "React", trending: true },
  { id: 2, title: "Backend Developer", company: "Amazon", location: "Hyderabad", category: "IT", skill: "Node.js", trending: true },
  { id: 3, title: "Python Developer", company: "Infosys", location: "Remote", category: "IT", skill: "Python", trending: true },
  { id: 4, title: "Full Stack Engineer", company: "Microsoft", location: "Pune", category: "IT", skill: "MERN" },
  { id: 5, title: "DevOps Engineer", company: "IBM", location: "Chennai", category: "IT", skill: "AWS" },

  // DATA
  { id: 6, title: "Data Analyst", company: "Deloitte", location: "Mumbai", category: "Data", skill: "Excel" },
  { id: 7, title: "Data Scientist", company: "TCS", location: "Bangalore", category: "Data", skill: "Machine Learning", trending: true },
  { id: 8, title: "Business Analyst", company: "Accenture", location: "Gurgaon", category: "Data", skill: "SQL" },

  // DESIGN
  { id: 9, title: "UI/UX Designer", company: "Adobe", location: "Remote", category: "Design", skill: "Figma", trending: true },
  { id: 10, title: "Graphic Designer", company: "Canva", location: "Remote", category: "Design", skill: "Photoshop" },
  { id: 11, title: "Product Designer", company: "Swiggy", location: "Bangalore", category: "Design", skill: "UX Research" },

  // MARKETING
  { id: 12, title: "Digital Marketing Executive", company: "Flipkart", location: "Delhi", category: "Marketing", skill: "SEO" },
  { id: 13, title: "Content Writer", company: "Zoho", location: "Remote", category: "Marketing", skill: "Content" },
  { id: 14, title: "Social Media Manager", company: "Nykaa", location: "Mumbai", category: "Marketing", skill: "Instagram" },

  // FINANCE
  { id: 15, title: "Accountant", company: "EY", location: "Hyderabad", category: "Finance", skill: "Tally" },
  { id: 16, title: "Financial Analyst", company: "KPMG", location: "Gurgaon", category: "Finance", skill: "Finance Modeling" },
  { id: 17, title: "Auditor", company: "PwC", location: "Bangalore", category: "Finance", skill: "Audit" },

  // HR
  { id: 18, title: "HR Executive", company: "Infosys", location: "Chennai", category: "HR", skill: "Recruitment" },
  { id: 19, title: "Talent Acquisition", company: "Wipro", location: "Pune", category: "HR", skill: "Hiring" },

  // EDUCATION
  { id: 20, title: "Math Teacher", company: "CBSE School", location: "Hyderabad", category: "Education", skill: "Teaching" },
  { id: 21, title: "Physics Lecturer", company: "Junior College", location: "Vijayawada", category: "Education", skill: "Physics" },
  { id: 22, title: "Online Tutor", company: "Byju’s", location: "Remote", category: "Education", skill: "Online Teaching" },

  // HEALTHCARE
  { id: 23, title: "Staff Nurse", company: "Apollo Hospital", location: "Chennai", category: "Healthcare", skill: "Nursing" },
  { id: 24, title: "Medical Coder", company: "Optum", location: "Hyderabad", category: "Healthcare", skill: "ICD Coding" },

  // SALES
  { id: 25, title: "Sales Executive", company: "Reliance", location: "Mumbai", category: "Sales", skill: "Sales" },
  { id: 26, title: "Business Development Manager", company: "Zomato", location: "Delhi", category: "Sales", skill: "Negotiation" },

  // OPERATIONS
  { id: 27, title: "Operations Manager", company: "Ola", location: "Bangalore", category: "Operations", skill: "Management" },
  { id: 28, title: "Supply Chain Analyst", company: "Flipkart", location: "Bangalore", category: "Operations", skill: "Logistics" },

  // GOVERNMENT / OTHER
  { id: 29, title: "Bank Clerk", company: "SBI", location: "Hyderabad", category: "Government", skill: "Banking" },
  { id: 30, title: "Village Revenue Officer", company: "AP Govt", location: "Andhra Pradesh", category: "Government", skill: "Administration" },

  
  //NON-IT JOBS
  { id: 31, title: "HR Executive", company: "Reliance", category: "HR", skill: "Recruitment", location: "Mumbai" },
  { id: 32, title: "Accountant", company: "Deloitte", category: "Finance", skill: "Accounting", location: "Bangalore" },
  { id: 33, title: "Marketing Executive", company: "Flipkart", category: "Marketing", skill: "Digital Marketing", location: "Remote" },
  { id: 34, title: "Sales Manager", company: "Byju’s", category: "Sales", skill: "Sales Strategy", location: "Chennai" },
  { id: 35, title: "Content Writer", company: "Zomato", category: "Content", skill: "Writing", location: "Remote" },
  { id: 36, title: "Graphic Designer", company: "Canva", category: "Design", skill: "Photoshop", location: "Remote" },
  { id: 37, title: "Business Analyst", company: "EY", category: "Business", skill: "Analysis", location: "Delhi" },
  { id: 38, title: "Operations Manager", company: "Swiggy", category: "Operations", skill: "Management", location: "Bangalore" },
  { id: 39, title: "Supply Chain Analyst", company: "Amazon", category: "Logistics", skill: "Supply Chain", location: "Pune" },
  { id: 40, title: "Customer Support Executive", company: "Paytm", category: "Support", skill: "Communication", location: "Noida" },

  // EXTRA
  { id: 41, title: "QA Engineer", company: "Capgemini", location: "Pune", category: "IT", skill: "Testing" },
  { id: 42, title: "Mobile App Developer", company: "Paytm", location: "Noida", category: "IT", skill: "Flutter" },
  { id: 43, title: "Cyber Security Analyst", company: "HCL", location: "Chennai", category: "IT", skill: "Security" },
  { id: 44, title: "Cloud Engineer", company: "Oracle", location: "Bangalore", category: "IT", skill: "Cloud" },
  { id: 45, title: "AI Engineer", company: "OpenAI", location: "Remote", category: "IT", skill: "AI", trending: true }


];


  // Load jobs initially
  useEffect(() => {
    setFilteredJobs(jobs);
  }, []);

  //  Debounced Search Logic
  const handleSearch = debounce(() => {
    setLoading(true);

    setTimeout(() => {
      let results = [...jobs];

      // 1Search
      results = results.filter(job =>
        job.title.toLowerCase().includes(search.toLowerCase())
      );

      // 2️ Location filter
      if (locationFilter !== "All") {
        results = results.filter(job => job.location === locationFilter);
      }

      // 3 Sorting
      if (sortBy === "az") {
        results.sort((a, b) => a.title.localeCompare(b.title));
      }
      if (sortBy === "za") {
        results.sort((a, b) => b.title.localeCompare(a.title));
      }
      if (sortBy === "new") {
        results.sort((a, b) => new Date(b.date) - new Date(a.date));
      }

      setFilteredJobs(results);
      setLoading(false);
    }, 800);
  }, 400);

  useEffect(() => {
    handleSearch();
  }, [search, locationFilter, sortBy]);

  return (
    <section className="jobs-page">
      <h2>Search Jobs</h2>

      <div className="filters" style={{ position: "relative" }}>
        <input
          type="text"
          placeholder="Search title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={locationFilter}
          onChange={(e) => setLocationFilter(e.target.value)}
        >
          <option>All</option>
          <option>Remote</option>
          <option>Chennai</option>
          <option>Delhi</option>
          <option>Hyderabad</option>
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="none">Sort</option>
          <option value="az">A-Z</option>
          <option value="za">Z-A</option>
          <option value="new">Newest</option>
        </select>

        {loading && <Spinner />}
      </div>

      <div className="job-cards">
        {filteredJobs.map((job, i) => (
          <JobCard key={i} {...job} />
        ))}
      </div>
    </section>
  );
}

//  Debounce function
function debounce(func, delay) {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), delay);
  };
}




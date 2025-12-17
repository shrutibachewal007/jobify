/*export default function About() {
  return (
    <section className="about-page">
      <h2>About Jobify</h2>

      <p className="about-text">
        Jobify is a modern job portal built to bridge the gap between talented
        professionals and leading companies across India. We focus on simplicity,
        speed, and transparency to make job searching stress-free.
      </p>
*/
      {/* STATS */}
      {/*<div className="about-stats">
        <div>
          <h3>50K+</h3>
          <p>Active Job Seekers</p>
        </div>
        <div>
          <h3>10K+</h3>
          <p>Companies</p>
        </div>
        <div>
          <h3>1L+</h3>
          <p>Jobs Posted</p>
        </div>
      </div>*/}

      {/* CARDS */}
     /* <div className="about-cards">
        <div className="about-card">
          <h3>🎯 Our Mission</h3>
          <p>
            To empower job seekers with smart tools like advanced search,
            filters, and a seamless application process.
          </p>
        </div>

        <div className="about-card">
          <h3>Our Vision</h3>
          <p>
            To become India’s most trusted and user-friendly career platform.
          </p>
        </div>

        <div className="about-card">
          <h3>What Makes Us Different</h3>
          <p>
            Clean UI, dark mode support, fast performance, and job listings
            powered by real-time APIs.
          </p>
        </div>

        <div className="about-card">
          <h3>Our Values</h3>
          <p>
            Transparency, innovation, inclusivity, and continuous learning.
          </p>
        </div>
      </div>

      <div className="about-card">
          <h3>Technology Stack</h3>
          <p>
            Built using React, modern CSS, and scalable architecture to ensure
            fast performance and a smooth user experience.
          </p>
        </div>

        <div className="about-card">
          <h3>Who We Serve</h3>
          <p>
            Jobify serves students, freshers, and professionals from diverse backgrounds,
            offering career opportunities across IT, Non-IT, Corporate, Technical,
            Creative, and Government sectors — all through one smart, easy-to-use platform.
            </p>
        </div>
*/
      {/* CTA */}
      /*<div className="about-cta">
        <h3>Ready to take the next step in your career?</h3>
        <p>Explore thousands of job opportunities today.</p>
        <a href="/jobs" className="about-btn">Browse Jobs</a>
      </div>
    </section>
  );
}*/
///////////////////////////////////////////////////////////////////////////////////////

export default function About() {
  return (
    <section className="about-page">
      <h2>About Jobify</h2>

      <p className="about-text">
        Jobify is a modern job portal built to bridge the gap between talented
        professionals and leading companies across India. We focus on simplicity,
        speed, and transparency to make job searching stress-free.
      </p>

      {/* FIXED GRID */}
      <div className="about-grid">
        <div className="about-card">
          <h3>🎯 Our Mission</h3>
          <p>
            Empower job seekers with smart tools like advanced search, filters,
            and seamless applications.
          </p>
        </div>

        <div className="about-card">
          <h3>👁️ Our Vision</h3>
          <p>
            To become India’s most trusted and user-friendly career platform.
          </p>
        </div>

        <div className="about-card">
          <h3>✨ What Makes Us Different</h3>
          <p>
            Clean UI, dark mode support, fast performance, and modern design.
          </p>
        </div>

        <div className="about-card">
          <h3>💡 Our Values</h3>
          <p>
            Transparency, innovation, inclusivity, and continuous learning.
          </p>
        </div>

        <div className="about-card">
          <h3>🛠 Technology Stack</h3>
          <p>
            Built with React, modern CSS, and scalable architecture.
          </p>
        </div>

        <div className="about-card">
          <h3>👥 Who We Serve</h3>
          <p>
            Students, freshers, and professionals across IT & Non-IT sectors.
          </p>
        </div>
      </div>

      {/* CTA */}
      <div className="about-cta">
        <h3>Ready to grow your career?</h3>
        <a href="/jobs" className="about-btn">Browse Jobs</a>
      </div>
    </section>
  );
}


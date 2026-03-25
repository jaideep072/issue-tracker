// ─── ABOUT & CONTACT PAGES ──────────────────────────────────────────────────

export function AboutPage({ onNavigate }) {
  const cards = [
    {
      icon: "🎯",
      title: "Our Mission",
      text: "To eliminate the chaos of untracked bugs and scattered task lists. We believe great software starts with a great process — and that process starts here.",
    },
    {
      icon: "⚡",
      title: "Why We Built This",
      text: "Most issue trackers are bloated, confusing, or enterprise-only. We built something lean, beautiful, and fast — something your whole team will actually want to use.",
    },
  ];

  return (
    <div className="info-page">
      <div className="info-hero">
        <div className="shape shape--large" />
        <div className="shape shape--medium" />

        <button className="info-back" onClick={() => onNavigate("home")}>← Back</button>

        <div className="info-badge">
          <span className="info-badge-text">About Issue Tracker</span>
        </div>

        <h1 className="info-hero-title">
          Built for Teams.
          <br />
          <span className="accent">Designed for Clarity.</span>
        </h1>

        <p className="info-hero-copy">
          Issue Tracker is a modern, intuitive platform that helps software teams track bugs, manage work, and ship products faster — without the complexity.
        </p>
      </div>

      <div className="info-section">
        <div className="info-grid">
          {cards.map(card => (
            <div key={card.title} className="info-card">
              <div className="info-card-icon">{card.icon}</div>
              <h3 className="info-card-title">{card.title}</h3>
              <p className="info-card-text">{card.text}</p>
            </div>
          ))}
        </div>

        <div className="info-cta">
          <div className="info-cta-title">Ready to get started?</div>
          <div className="info-cta-copy">Jump into your dashboard and start tracking issues like a pro.</div>
          <button className="info-cta-btn" onClick={() => onNavigate("dashboard")}>Go to Dashboard →</button>
        </div>
      </div>
    </div>
  );
}

export function ContactPage({ onNavigate }) {
  const contacts = [
    { name: "Arjun Sharma",   role: "Project Lead",          phone: "+91 8125774875", avatar: "AS", color: "#0ea5e9" },
    { name: "Priya Reddy",    role: "Backend Engineer",       phone: "+91 8309105471", avatar: "PR", color: "#7c3aed" },
    { name: "Rahul Nair",     role: "Frontend Developer",     phone: "+91 9876543210", avatar: "RN", color: "#059669" },
    { name: "Sneha Iyer",     role: "QA Engineer",            phone: "+91 9123456789", avatar: "SI", color: "#dc2626" },
    { name: "Karan Mehta",    role: "DevOps Engineer",        phone: "+91 9988776655", avatar: "KM", color: "#b45309" },
    { name: "Divya Pillai",   role: "Product Manager",        phone: "+91 7654321098", avatar: "DP", color: "#be185d" },
    { name: "Aditya Bose",    role: "UI Designer",            phone: "+91 9345678901", avatar: "AB", color: "#0891b2" },
    { name: "Neha Kulkarni",  role: "Full-stack Developer",   phone: "+91 8765432109", avatar: "NK", color: "#16a34a" },
    { name: "Vikram Joshi",   role: "Security Engineer",      phone: "+91 9456789012", avatar: "VJ", color: "#9333ea" },
    { name: "Ananya Das",     role: "Data Engineer",          phone: "+91 8234567890", avatar: "AD", color: "#ea580c" },
  ];

  return (
    <div className="contact-page">
      <div className="contact-hero">
        <div className="shape shape--right" />
        <button className="contact-back" onClick={() => onNavigate("home")}>← Back</button>

        <div className="contact-badge">
          <span className="contact-badge-text">Get In Touch</span>
        </div>

        <h1 className="contact-title">
          Meet the <span className="accent">Team</span>
        </h1>

        <p className="contact-copy">
          Reach out to any of our team members directly. We're here to help.
        </p>
      </div>

      <div className="contact-section">
        <div className="contact-grid">
          {contacts.map((c, i) => (
            <div key={i} className="contact-card">
              <div
                className="contact-avatar"
                style={{ "--contact-avatar-bg": `${c.color}22`, "--contact-avatar-border": `${c.color}44` }}
              >
                <span className="contact-avatar-text" style={{ "--contact-avatar-text": c.color }}>{c.avatar}</span>
              </div>
              <div className="contact-details">
                <div className="contact-name">{c.name}</div>
                <div className="contact-role">{c.role}</div>
                <a className="contact-phone" href={`tel:${c.phone}`}>
                  📞 {c.phone}
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="contact-map">
          <div className="contact-map-icon">📍</div>
          <h3 className="contact-map-title">Our Office</h3>
          <p className="contact-map-text">Hyderabad, Telangana, India — 500081</p>
          <p className="contact-map-subtext">Mon – Fri · 9:00 AM – 6:00 PM IST</p>
        </div>
      </div>
    </div>
  );
}

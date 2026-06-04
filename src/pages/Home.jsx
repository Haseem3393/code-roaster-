import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useInView, useTypewriter, useCountUp } from "../hooks/useAnimations";

const FEATURES = [
  {
    title: "Comedy Roasts",
    desc: "Your code gets analyzed and roasted in a way that's actually entertaining to read.",
    icon: "{ }",
  },
  {
    title: "Bug Detection",
    desc: "Real bugs identified and explained clearly, so you can fix them immediately.",
    icon: "! ",
  },
  {
    title: "Improvement Tips",
    desc: "Practical suggestions to write better, cleaner code next time.",
    icon: "→ ",
  },
  {
    title: "14+ Languages",
    desc: "Tamil, Telugu, Hindi, English, Spanish, French, and more.",
    icon: "//",
  },
];

const STATS = [
  { value: 500, suffix: "+", label: "Codes Roasted" },
  { value: 10, suffix: "K+", label: "Developers" },
  { value: 1000, suffix: "+", label: "Bugs Found" },
];

const FAQ_ITEMS = [
  {
    q: "How does it work?",
    a: "Paste your code, select a language, and click roast. The AI analyzes your code and returns a comedy roast, bug report, and improvement tips.",
  },
  {
    q: "Is my code stored anywhere?",
    a: "No. Your code is processed in real-time and never stored or logged.",
  },
  {
    q: "What languages are supported?",
    a: "Any programming language works — JavaScript, Python, Java, C++, Go, Rust, and more.",
  },
  {
    q: "Will this actually help me improve?",
    a: "Every roast includes serious bug reports and actionable improvement tips alongside the comedy.",
  },
];

const CODE_SAMPLE = `function getUser(id) {
  return fetch('/api/users/' + id)
    .then(res => res.json())
    .catch(err => console.log(err))
}

// Can you spot the bugs?
// Let the AI roast find them...`;

function StatCounter({ value, suffix, label }) {
  const [ref, isVisible] = useInView();
  const [count, start] = useCountUp(value, 1800);

  useEffect(() => {
    if (isVisible) start();
  }, [isVisible, start]);

  return (
    <div className="stat" ref={ref}>
      <h2>
        {isVisible ? count : 0}
        {suffix}
      </h2>
      <p>{label}</p>
    </div>
  );
}

function RevealCard({ children, delay = 0, className = "" }) {
  const [ref, isVisible] = useInView();

  return (
    <div
      ref={ref}
      className={`reveal-card ${isVisible ? "reveal-card--visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

const Home = () => {
  const title = "Code Roaster";
  const { displayed, done } = useTypewriter(title, 80, 200);

  return (
    <div className="home-container">
      {/* Hero */}
      <section className="home-hero">
        <div className="hero-badge">AI-Powered Code Review</div>
        <h1>
          <span className="hero-title">{displayed}</span>
          <span className={`cursor ${done ? "cursor--blink" : ""}`}>|</span>
        </h1>
        <p className="tagline">
          Paste your code. Get roasted. Learn something new.
        </p>
        <div className="hero-actions">
          <Link to="/roast" className="cta-button cta-button--primary">
            Start Roasting
            <span className="cta-arrow">→</span>
          </Link>
          <a href="#features" className="cta-button cta-button--ghost">
            See Features
          </a>
        </div>
      </section>

      {/* Code showcase */}
      <RevealCard className="code-showcase">
        <div className="code-showcase__header">
          <span className="code-dot code-dot--red" />
          <span className="code-dot code-dot--yellow" />
          <span className="code-dot code-dot--green" />
          <span className="code-showcase__title">example.js</span>
        </div>
        <pre className="code-showcase__body">
          <code>{CODE_SAMPLE}</code>
        </pre>
      </RevealCard>

      {/* Features */}
      <section className="home-features" id="features">
        {FEATURES.map((f, i) => (
          <RevealCard key={f.title} delay={i * 100} className="feature-card">
            <span className="feature-icon">{f.icon}</span>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </RevealCard>
        ))}
      </section>

      {/* Stats */}
      <RevealCard className="home-stats">
        {STATS.map((s) => (
          <StatCounter key={s.label} {...s} />
        ))}
      </RevealCard>

      {/* CTA */}
      <RevealCard className="home-cta">
        <h2>Ready to see what the AI thinks of your code?</h2>
        <Link to="/roast" className="cta-button cta-button--primary">
          Start Roasting
          <span className="cta-arrow">→</span>
        </Link>
      </RevealCard>

      {/* FAQ */}
      <RevealCard className="home-faq">
        <h2>FAQ</h2>
        {FAQ_ITEMS.map((item, i) => (
          <RevealCard key={i} delay={i * 80} className="faq-item">
            <h4>{item.q}</h4>
            <p>{item.a}</p>
          </RevealCard>
        ))}
      </RevealCard>
    </div>
  );
};

export default Home;

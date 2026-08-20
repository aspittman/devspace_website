"use client";

import { FormEvent, useState } from "react";

const services = [
  { icon: "⌘", title: "Custom Websites", text: "Purpose-built digital experiences that look sharp, load fast, and turn visitors into customers." },
  { icon: "↗", title: "Search Engine Optimization", text: "A practical, data-led SEO strategy that brings qualified traffic to your business." },
  { icon: "▣", title: "App Development", text: "Powerful, intuitive mobile products engineered around the way your customers really work." },
  { icon: "◎", title: "Targeted Ads", text: "Focused ad campaigns that put your brand in front of the right people at the right moment." },
];

const benefits = [
  ["01", "Custom website design", "Distinctive, responsive websites shaped around your brand and built to convert."],
  ["02", "Pay-per-click advertising", "Clear, engaging campaigns managed by a creative team that cares about every click."],
  ["03", "Mobile app development", "High-performing applications that make complex customer journeys feel beautifully simple."],
  ["04", "User experience optimization", "Frictionless navigation, fast loading, and thoughtful interaction on every device."],
  ["05", "Search engine optimization", "Search strategies that improve visibility and attract the audience you want."],
  ["06", "Lead generation solutions", "Smart tools and campaigns that consistently turn attention into qualified leads."],
];

const projects = [
  { name: "Central Pro Tile", kind: "Website · Design & build", className: "tile", url: "centralprotile.com" },
  { name: "PSI Tops", kind: "Ecommerce · Development", className: "psi", url: "psitops.com" },
  { name: "Utah Solidarity", kind: "Nonprofit · Digital platform", className: "utah", url: "utahsolidarity.party" },
  { name: "Earth Stewardship", kind: "Community · Web design", className: "earth", url: "ldsearthstewardship.org" },
];

const posts = [
  { tag: "Technology", date: "May 18, 2025", title: "Choosing the best processor for you", text: "A clear guide to finding the right CPU for the way you work, create, and play." },
  { tag: "Business marketing", date: "April 06, 2025", title: "The power of Local Service Ads", text: "How local businesses can connect with customers already searching for their services." },
  { tag: "Marketing", date: "March 22, 2025", title: "5 email platforms for growing brands", text: "Our favorite budget-friendly tools for building meaningful customer relationships." },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <main>
      <header className="nav-wrap">
        <a className="brand" href="#top" aria-label="DevSpace home">
          <span className="brand-mark"><i /><i /><i /></span>
          <span>DEVSPACE<small>TECHNOLOGIES</small></span>
        </a>
        <button className="menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? "×" : "☰"}</button>
        <nav className={menuOpen ? "open" : ""}>
          <a href="#services">Services</a><a href="#method">Our Method</a><a href="#work">Projects</a><a href="#insights">Insights</a>
          <a className="nav-cta" href="#contact">Let&apos;s talk <span>↗</span></a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-shade" />
        <div className="hero-content">
          <div className="eyebrow light"><span /> DESIGN · DEVELOPMENT · GROWTH</div>
          <h1>Digital experiences<br />built to <em>move</em><br />business forward.</h1>
          <p>We create high-performing websites, apps, and campaigns for ambitious brands ready for what&apos;s next.</p>
          <div className="hero-actions">
            <a className="button primary" href="#contact">Start your project <span>↗</span></a>
            <a className="text-link" href="#work">Explore our work <span>↓</span></a>
          </div>
        </div>
        <div className="scroll-note">SCROLL TO DISCOVER <i /></div>
        <aside className="hero-stat"><strong>10+</strong><span>Years crafting<br />digital products</span></aside>
      </section>

      <section className="services section" id="services">
        <div className="section-heading split">
          <div><div className="eyebrow"><span /> WHAT WE DO</div><h2>Everything you need<br />to thrive <em>online.</em></h2></div>
          <p>Strategy, design, technology, and marketing — one connected team from first idea to lasting growth.</p>
        </div>
        <div className="service-grid">
          {services.map((item, i) => <article className="service-card" key={item.title}>
            <span className="card-number">0{i + 1}</span><div className="service-icon">{item.icon}</div>
            <h3>{item.title}</h3><p>{item.text}</p><a href="#contact" aria-label={`Learn about ${item.title}`}>Explore service <span>↗</span></a>
          </article>)}
        </div>
      </section>

      <section className="method" id="method">
        <div className="method-visual"><div className="orbit"><div className="orb">D<span>+</span></div><i /><i /><i /></div><div className="method-label"><b>One team.</b><br />Infinite possibilities.</div></div>
        <div className="method-copy">
          <div className="eyebrow light"><span /> HOW WE HELP</div><h2>Good work starts with<br /><em>the right process.</em></h2>
          <p className="lead">No black boxes. No needless complexity. Just a collaborative, clear path from big idea to measurable impact.</p>
          <div className="method-list">
            {benefits.map(([num, title, text]) => <div className="method-item" key={num}><span>{num}</span><div><h3>{title}</h3><p>{text}</p></div></div>)}
          </div>
        </div>
      </section>

      <section className="work section" id="work">
        <div className="section-heading"><div className="eyebrow"><span /> SELECTED WORK</div><h2>Ideas we&apos;ve brought<br /><em>to life.</em></h2></div>
        <div className="project-grid">
          {projects.map((p, i) => <a className={`project project-${i + 1}`} href={`https://${p.url}`} target="_blank" rel="noreferrer" key={p.name}>
            <div className={`project-art ${p.className}`}><div className="browser"><i /><i /><i /><div className="browser-content"><b>{p.name}</b><span>{p.url}</span></div></div></div>
            <div className="project-meta"><div><span>{p.kind}</span><h3>{p.name}</h3></div><b>↗</b></div>
          </a>)}
        </div>
        <a className="button outline" href="#contact">View all projects <span>↗</span></a>
      </section>

      <section className="numbers"><div><strong>95+</strong><span>Projects launched</span></div><div><strong>4.9</strong><span>Average client rating</span></div><div><strong>87%</strong><span>Referral-based work</span></div><div><strong>10+</strong><span>Years of experience</span></div></section>

      <section className="insights section" id="insights">
        <div className="section-heading split"><div><div className="eyebrow"><span /> DEVSPACE NEWS</div><h2>Thinking, tools,<br />and <em>fresh ideas.</em></h2></div><a className="text-link dark" href="#insights">View all insights <span>↗</span></a></div>
        <div className="post-grid">{posts.map((post, i) => <article className="post" key={post.title}><div className={`post-art post-art-${i + 1}`}><span>{i === 0 ? "CPU" : i === 1 ? "LOCAL" : "EMAIL"}</span></div><div className="post-info"><div className="post-tags"><span>{post.tag}</span><time>{post.date}</time></div><h3>{post.title}</h3><p>{post.text}</p><a href="#contact">Read article <span>↗</span></a></div></article>)}</div>
      </section>

      <section className="contact" id="contact">
        <div className="contact-copy"><div className="eyebrow light"><span /> LET&apos;S BUILD SOMETHING</div><h2>Have an idea?<br /><em>Let&apos;s make it real.</em></h2><p>Tell us a little about your project and we&apos;ll get back to you within two business days.</p><div className="contact-details"><a href="tel:+19549133356">+1 (954) 913-3356</a><a href="mailto:hello@devspacetechnologies.com">hello@devspacetechnologies.com</a><span>Salt Lake City, Utah</span></div></div>
        <form onSubmit={submit}>
          <label>Your name<input required name="name" placeholder="Jane Smith" /></label>
          <label>Email address<input required type="email" name="email" placeholder="jane@company.com" /></label>
          <label>What can we help with?<select name="service" defaultValue=""><option value="" disabled>Select a service</option><option>Website design & development</option><option>Mobile app development</option><option>Search engine optimization</option><option>Targeted advertising</option></select></label>
          <label>Tell us about your project<textarea required name="message" rows={3} placeholder="A few details about your goals, timeline, and budget..." /></label>
          <button className="button primary" type="submit">{sent ? "Message sent — thank you!" : "Send your message ↗"}</button>
        </form>
      </section>

      <footer><div className="footer-main"><div className="footer-brand"><a className="brand inverse" href="#top"><span className="brand-mark"><i /><i /><i /></span><span>DEVSPACE<small>TECHNOLOGIES</small></span></a><p>Full-service digital design, development, and marketing for brands built to grow.</p></div><div><h4>Explore</h4><a href="#services">Services</a><a href="#method">Our method</a><a href="#work">Projects</a><a href="#insights">Insights</a></div><div><h4>Services</h4><a href="#contact">Web design</a><a href="#contact">App development</a><a href="#contact">SEO</a><a href="#contact">Digital marketing</a></div><div><h4>Connect</h4><a href="https://www.linkedin.com" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://www.instagram.com" target="_blank" rel="noreferrer">Instagram ↗</a><a href="mailto:hello@devspacetechnologies.com">Email us ↗</a></div></div><div className="footer-bottom"><span>© 2026 DevSpace Technologies. All rights reserved.</span><span>Privacy &nbsp; Terms</span><a href="#top">Back to top ↑</a></div></footer>
    </main>
  );
}

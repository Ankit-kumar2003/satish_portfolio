import React from "react";
import "./index.css";
import photo from "./assets/satish.jpg";

const CERT = "https://drive.google.com/file/d/1Qy2j1FJJ7IKWOGX0z_uFjy2kVfp4KsX8/view?usp=drivesdk";

const Vessel = ({ children }) => (
  <svg viewBox="0 0 200 240" role="img" aria-hidden="true" className="art">
    <path d="M62 0 C70 70 52 140 66 240 M138 0 C130 70 148 140 134 240" className="vwall" />
    <path d="M62 0 C70 70 52 140 66 240 L134 240 C148 140 130 70 138 0Z" className="vfill" />
    {children}
  </svg>
);
const IVC = () => (
  <Vessel>
    <g className="strut">
      {[-36, -22, -8, 8, 22, 36].map((d) => (<path key={d} d={`M${100 + d * 0.15} 70 L${100 + d * 1.2} 150`} />))}
      <path d="M72 150 Q100 164 128 150" />
    </g>
    <circle cx="100" cy="68" r="5" className="dot" />
    <path d="M100 6 V60" className="flow" />
  </Vessel>
);
const Coil = () => (
  <Vessel>
    <path className="strut" d="M78 90 q22 -18 44 0 q-22 18 -44 0 M80 112 q20 -18 40 0 q-20 18 -40 0 M82 134 q18 -16 36 0 q-18 16 -36 0 M84 154 q16 -14 32 0 q-16 14 -32 0" />
    <path d="M100 6 V70" className="flow" />
  </Vessel>
);
const Cross = () => (
  <svg viewBox="0 0 200 160" aria-hidden="true" className="art wide">
    <rect x="20" y="50" width="160" height="100" rx="6" className="bld" />
    <rect x="76" y="20" width="48" height="130" rx="6" className="bld2" />
    <path d="M94 38h12v12h12v12h-12v12h-12V62H82V50h12z" className="plus" />
    {[0, 1, 2].map((r) => [0, 1].map((c) => (
      <rect key={r + "" + c} x={36 + c * 76 + (c ? 48 : 0)} y={66 + r * 26} width="22" height="14" rx="2" className="win" />
    )))}
    <rect x="90" y="108" width="20" height="42" rx="2" className="door" />
  </svg>
);
const Handshake = () => (
  <svg viewBox="0 0 200 160" aria-hidden="true" className="art wide">
    <circle cx="60" cy="52" r="20" className="bld2" /><path d="M24 128c0-28 16-42 36-42s36 14 36 42z" className="bld2" />
    <circle cx="140" cy="52" r="20" className="bld" /><path d="M104 128c0-28 16-42 36-42s36 14 36 42z" className="bld" />
    <path d="M88 100h24" className="flow" />
  </svg>
);

const cards = [
  { t: "Case support with doctors", d: "I coordinate how implant products are used case by case, so the surgical team has what the procedure needs.", art: <IVC />, big: true },
  { t: "Hospital relationships", d: "Steady, professional contact with doctors and hospital teams, built on clear answers and follow-through.", art: <Handshake /> },
  { t: "Product communication", d: "Plain explanations of features, availability and usage, shared quickly and accurately.", art: <Coil /> },
  { t: "Orders and supply", d: "Enquiries, order follow-ups, supply status and paperwork, tracked until delivery.", art: <Cross /> },
];
const trainings = [
  { t: "Embolization Techniques and IVC Filter Placement & Retrieval Skills Course", w: "Cook Medical Vista Education and Training, led by Dr. Avinash Kumar, Lemon Tree Premier, Patna", date: "May 25, 2026", art: <IVC /> },
  { t: "Product Training, Certificate of Participation", w: "Balt India Pvt. Ltd., three-day training", date: "October 12–14, 2026", art: <Coil /> },
];

function App() {
  return (
    <>
      <header className="nav">
        <a href="#top" className="logo">Satish Kumar Yadav</a>
        <nav>
          <a href="#work">Work</a><a href="#experience">Experience</a><a href="#training">Training</a><a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="copy">
            <p className="tag">Medical-device sales, Patna</p>
            <h1>Getting the right device to the right surgical team.</h1>
            <p className="lede">I’m Satish, Executive Sales Manager at MAX LIFE CARE, a distributor of Cook Medical India. I work with doctors and hospitals on implant requirements, orders and supply.</p>
            <div className="cta">
              <a className="btn primary" href="tel:+919065266631">Call +91 90652 66631</a>
              <a className="btn" href="mailto:satishmax6663@gmail.com">Send an email</a>
            </div>
            <dl className="facts">
              <div><dt>Current role</dt><dd>Executive Sales Manager</dd></div>
              <div><dt>Since</dt><dd>January 2026</dd></div>
              <div><dt>Trained in</dt><dd>Embolization and IVC filters</dd></div>
              <div><dt>Languages</dt><dd>Hindi, English</dd></div>
            </dl>
          </div>
          <figure className="frame">
            <div className="arch main"><img src={photo} alt="Satish Kumar Yadav in a surgical cap and scrubs, seated in a hospital room" /></div>
            <figcaption>Satish Kumar Yadav</figcaption>
          </figure>
        </section>

        <section id="work" className="sec">
          <h2>What I do for hospitals and doctors</h2>
          <div className="grid">
            {cards.map((c, i) => (
              <article key={i} className={"card" + (c.big ? " big" : "")}>
                <div className="artbox">{c.art}</div>
                <h3>{c.t}</h3><p>{c.d}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="sec">
          <h2>Experience</h2>
          <ol className="timeline">
            <li>
              <span className="when">January 2026 to now</span>
              <h3>Executive Sales Manager</h3>
              <p className="org">MAX LIFE CARE, distributor of Cook Medical India Pvt. Ltd., Patna, Bihar</p>
              <ul>
                <li>Promote and coordinate medical-device products with hospitals, doctors and healthcare professionals.</li>
                <li>Support surgical implant requirements and coordinate product use case by case with doctors and hospital teams.</li>
                <li>Handle product enquiries, order follow-ups, supply status and documentation so deliveries stay accurate and on time.</li>
                <li>Share product features, availability and usage clearly to meet customer requirements on time.</li>
              </ul>
            </li>
          </ol>
        </section>

        <section id="training" className="sec">
          <h2>Training and certificates</h2>
          <div className="trains">
            {trainings.map((t, i) => (
              <article key={i} className="train">
                <div className="artbox small">{t.art}</div>
                <div>
                  <h3>{t.t}</h3>
                  <p>{t.w}</p>
                  <p className="date">{t.date}</p>
                  <a className="link" href={CERT} target="_blank" rel="noreferrer">View certificate</a>
                </div>
              </article>
            ))}
          </div>
          <p className="edu"><strong>Education:</strong> I.Sc. (Intermediate), 2024</p>
        </section>

        <section id="contact" className="sec contact">
          <h2>Let’s talk about your next case</h2>
          <p>Reach out for product enquiries, availability or support with a surgical requirement.</p>
          <div className="cta">
            <a className="btn primary" href="tel:+919065266631">+91 90652 66631</a>
            <a className="btn" href="mailto:satishmax6663@gmail.com">satishmax6663@gmail.com</a>
          </div>
        </section>
      </main>
      <footer>Satish Kumar Yadav, Patna, Bihar</footer>
    </>
  );
}
export default App;

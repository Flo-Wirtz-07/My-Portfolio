/* BR.10 — Reusable personal profile. No navigation or animation state. */
import "./About.css";

export default function About() {
  return (
    <article className="personal-profile">
      <span className="genesis-eyebrow">BR.10 / PERSONAL PROFILE</span>
      <h2 className="genesis-title">BISHAL<br />RAY.</h2>
      <p className="genesis-description">Different pitch. Same passion.</p>
      <dl className="profile-facts">
        <div><dt>Profession</dt><dd>Cloud Operations Engineer</dd></div>
        <div><dt>Company</dt><dd>Fidelity International</dd></div>
        <div><dt>Focus</dt><dd>Microsoft Azure · Software Engineering</dd></div>
      </dl>
    </article>
  );
}

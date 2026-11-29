export default function PageHead({ icon, eyebrow, title, sub, children }) {
  return (
    <section className="page-head">
      <div className="container">
        <span className="section-eyebrow"><i className={`fas ${icon}`}></i> {eyebrow}</span>
        <h1 className="section-title">{title}</h1>
        <p className="section-sub">{sub}</p>
        {children}
      </div>
    </section>
  );
}

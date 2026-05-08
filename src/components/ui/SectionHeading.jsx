function SectionHeading({ kicker, title, copy, action }) {
  return (
    <div className="section-heading">
      <div className="space-y-2">
        <p className="section-kicker">{kicker}</p>
        <h2 className="section-title">{title}</h2>
        {copy ? <p className="section-copy max-w-2xl">{copy}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export default SectionHeading;

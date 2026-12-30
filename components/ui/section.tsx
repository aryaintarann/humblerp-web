// The one section layout of the site: slash rule, heading on the left, optional action on the right, then content.
export function Section({
  id,
  title,
  text,
  action,
  before,
  children,
}: {
  id?: string;
  title: string;
  text?: string;
  action?: React.ReactNode;
  before?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section id={id} className="section">
      {before}
      <div className="wrap section-head">
        <div>
          <h2>{title}</h2>
          {text && <p>{text}</p>}
        </div>
        {action && <div className="actions">{action}</div>}
      </div>
      {children}
    </section>
  );
}

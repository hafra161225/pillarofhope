import './PageHero.css';

type Props = {
  kicker?: string;
  title: string;
  subtitle?: string;
  background: string;
};

export function PageHero({ kicker, title, subtitle, background }: Props) {
  return (
    <section className="page-hero-section" style={{ backgroundImage: `url(${background})` }}>
      <div className="page-hero-overlay" />
      <div className="container hero-content">
        {kicker ? <p className="kicker light">{kicker}</p> : null}
        <h1 className="page-hero-title">{title}</h1>
        {subtitle ? <p className="page-hero-subtitle">{subtitle}</p> : null}
      </div>
    </section>
  );
}

import { Link } from 'react-router-dom';
import { type Program } from '../data/programs';
import { usePrograms } from '../data/useContent';
import './OurPrograms.css';

type GridProps = {
  programs: readonly Program[];
};

export function ProgramGrid({ programs: items }: GridProps) {
  return (
    <div className="program-cards">
      {items.map((program) => (
        <Link key={program.slug} to={`/our-programs/${program.slug}`} className="program-card">
          <img src={program.image} alt="" />
          <div className="program-card-content">
            <h3>{program.title}</h3>
            <p>{program.description}</p>
            <span className="detail-toggle">Read more</span>
          </div>
        </Link>
      ))}
    </div>
  );
}

type Props = {
  showHeading?: boolean;
};

export function OurPrograms({ showHeading = true }: Props) {
  const { programs } = usePrograms();

  return (
    <section className="programs-section">
      <div className="container programs-container">
        {showHeading ? (
          <div className="programs-intro">
            <p className="kicker">What we do</p>
            <h2 className="section-title">Our Programs</h2>
            <p className="section-lead">
              We support children by providing school uniforms and essential school supplies to families who cannot
              afford them.
            </p>
          </div>
        ) : null}
        <ProgramGrid programs={programs} />
      </div>
    </section>
  );
}

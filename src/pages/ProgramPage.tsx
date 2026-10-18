import { Link, useParams } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { ProgramGrid } from '../components/OurPrograms';
import { ScreenLayout } from '../components/ScreenLayout';
import { usePrograms } from '../data/useContent';
import { NotFoundPage } from './NotFoundPage';
import '../components/OurPrograms.css';

export function ProgramPage() {
  const { slug } = useParams();
  const { programs, ready } = usePrograms();
  const program = programs.find((item) => item.slug === slug);

  if (!program && !ready) {
    return (
      <ScreenLayout>
        <section className="program-detail">
          <div className="container">
            <p className="section-lead">Loading…</p>
          </div>
        </section>
      </ScreenLayout>
    );
  }

  if (!program) {
    return <NotFoundPage />;
  }

  const related = programs.filter((item) => item.slug !== program.slug);

  return (
    <ScreenLayout>
      <PageHero kicker="Program" title={program.title} subtitle={program.description} background={program.image} />
      <article className="program-detail">
        <div className="container program-detail-layout">
          <div className="program-detail-image">
            <img src={program.image} alt="" />
          </div>
          <div className="program-detail-text">
            {program.details.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <Link to={program.href} className="detail-link">
              {program.hrefLabel}
            </Link>
          </div>
        </div>
      </article>
      <section className="programs-section related-programs">
        <div className="container programs-container">
          <div className="programs-intro">
            <p className="kicker">More to explore</p>
            <h2 className="section-title">Related programs</h2>
          </div>
          <ProgramGrid programs={related} />
        </div>
      </section>
    </ScreenLayout>
  );
}

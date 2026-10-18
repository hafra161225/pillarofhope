import { Link, useParams } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { ScreenLayout } from '../components/ScreenLayout';
import { StoryGrid } from '../components/PageStories';
import { useStories } from '../data/useContent';
import { NotFoundPage } from './NotFoundPage';
import '../components/PageStories.css';

export function StoryPage() {
  const { slug } = useParams();
  const { stories, ready } = useStories();
  const story = stories.find((item) => item.slug === slug);

  if (!story && !ready) {
    return (
      <ScreenLayout>
        <section className="story-detail">
          <div className="container">
            <p className="section-lead">Loading…</p>
          </div>
        </section>
      </ScreenLayout>
    );
  }

  if (!story) {
    return <NotFoundPage />;
  }

  const related = stories.filter((item) => item.slug !== story.slug);

  return (
    <ScreenLayout>
      <PageHero kicker="Story" title={story.title} subtitle={story.description} background={story.image} />
      <article className="story-detail">
        <div className="container story-detail-layout">
          <div className="story-detail-image">
            <img src={story.image} alt="" />
          </div>
          <div className="story-detail-text">
            {story.details.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <Link to={story.href} className="detail-link">
              {story.hrefLabel}
            </Link>
          </div>
        </div>
      </article>
      <section className="stories-section related-stories">
        <div className="container stories-container">
          <p className="kicker">Keep reading</p>
          <h2 className="section-title">Related stories</h2>
          <StoryGrid stories={related} />
        </div>
      </section>
    </ScreenLayout>
  );
}

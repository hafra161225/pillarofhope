import { Link } from 'react-router-dom';
import { type Story } from '../data/stories';
import { useStories } from '../data/useContent';
import './PageStories.css';

type GridProps = {
  stories: readonly Story[];
};

export function StoryGrid({ stories: items }: GridProps) {
  return (
    <div className="stories-grid">
      {items.map((story) => (
        <Link key={story.slug} to={`/stories/${story.slug}`} className="story-card">
          <img src={story.image} alt="" />
          <div className="story-content">
            <h3>{story.title}</h3>
            <p>{story.description}</p>
            <span className="detail-toggle">Read more</span>
          </div>
        </Link>
      ))}
    </div>
  );
}

export function PageStories() {
  const { stories } = useStories();

  return (
    <section className="stories-section">
      <div className="container stories-container">
        <p className="kicker">Impact</p>
        <h2 className="section-title">Heartwarming Stories</h2>
        <p className="section-lead stories-lead">
          Inspiring moments from our programs, volunteers, and the elderly people we support. Each story reflects the
          impact your support makes.
        </p>
        <StoryGrid stories={stories} />
      </div>
    </section>
  );
}

import Link from 'next/link';
import { creators } from '@/lib/data';
import CreatorCard from '@/components/CreatorCard';

export default function HomePage() {
  return (
    <div className="stack-lg">
      <section className="hero">
        <div className="hero-content">
          <h1>Book personalized video shoutouts</h1>
          <p>From your favorite creators, athletes, comedians, and more.</p>
          <div className="actions">
            <Link className="btn primary" href="/search">Find a creator</Link>
            <Link className="btn" href="/creators">Browse all</Link>
          </div>
        </div>
      </section>

      <section className="stack-md">
        <h2>Trending creators</h2>
        <div className="grid">
          {creators.slice(0, 8).map(c => (
            <CreatorCard key={c.id} creator={c} />
          ))}
        </div>
      </section>
    </div>
  );
}


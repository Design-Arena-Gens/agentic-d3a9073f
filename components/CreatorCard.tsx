import Link from 'next/link';
import type { Creator } from '@/lib/types';

export default function CreatorCard({ creator }: { creator: Creator }) {
  return (
    <article className="card">
      <img src={creator.photoUrl} alt={creator.name} />
      <div className="body">
        <div className="row" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontWeight: 700 }}>{creator.name}</div>
            <div className="muted" style={{ fontSize: 13 }}>{creator.handle}</div>
          </div>
          <span className="badge">{creator.category}</span>
        </div>
        <div className="row" style={{ justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
          <div className="muted">? {creator.rating.toFixed(1)} ({creator.reviews})</div>
          <div className="price">${creator.priceUsd}</div>
        </div>
        <div style={{ marginTop: 10 }}>
          <Link className="btn" href={`/creators/${creator.id}`}>Book</Link>
        </div>
      </div>
    </article>
  );
}


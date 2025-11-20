import { getCreatorById } from '@/lib/data';
import type { Metadata } from 'next';
import BookingForm from '@/components/BookingForm';

type Props = { params: { id: string } };

export function generateMetadata({ params }: Props): Metadata {
  const creator = getCreatorById(params.id);
  return {
    title: creator ? `${creator.name} | ShoutOuts` : 'Creator | ShoutOuts'
  };
}

export default function CreatorProfilePage({ params }: Props) {
  const creator = getCreatorById(params.id);
  if (!creator) {
    return <div><h1>Creator not found</h1></div>;
  }
  return (
    <div className="profile">
      <div>
        <img src={creator.photoUrl} alt={creator.name} />
        <div className="panel" style={{ marginTop: 12 }}>
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <div>
              <h1 style={{ margin: 0 }}>{creator.name}</h1>
              <div className="muted">{creator.handle} ? {creator.category}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div className="price" style={{ fontSize: 24 }}>${creator.priceUsd}</div>
              <div className="muted">Avg {creator.responseTimeDays}d delivery</div>
            </div>
          </div>
          <p style={{ marginTop: 12 }}>{creator.bio}</p>
          <div className="muted">? {creator.rating.toFixed(1)} ? {creator.reviews} reviews</div>
        </div>
      </div>
      <div>
        <div className="panel">
          <h2 style={{ marginTop: 0 }}>Request a shoutout</h2>
          <BookingForm creatorId={creator.id} priceUsd={creator.priceUsd} />
        </div>
      </div>
    </div>
  );
}


import { creators } from '@/lib/data';
import CreatorCard from '@/components/CreatorCard';

export const metadata = {
  title: 'Creators | ShoutOuts'
};

export default function CreatorsPage() {
  return (
    <div className="stack-md">
      <h1>All creators</h1>
      <div className="grid">
        {creators.map(c => (
          <CreatorCard key={c.id} creator={c} />
        ))}
      </div>
    </div>
  );
}


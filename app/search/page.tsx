 'use client';
import { creators } from '@/lib/data';
import CreatorCard from '@/components/CreatorCard';
import { useMemo, useState } from 'react';

export default function SearchPage() {
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('All');
  const [maxPrice, setMaxPrice] = useState<number | ''>('');

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return creators.filter(c => {
      const matchesQuery = !query || [c.name, c.handle, c.bio, c.category].join(' ').toLowerCase().includes(query);
      const matchesCategory = category === 'All' || c.category === category;
      const matchesPrice = maxPrice === '' || c.priceUsd <= (maxPrice as number);
      return matchesQuery && matchesCategory && matchesPrice;
    });
  }, [q, category, maxPrice]);

  return (
    <div className="stack-md">
      <h1>Search creators</h1>
      <div className="panel">
        <div className="row" style={{ flexWrap: 'wrap' }}>
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search name, handle, bio..." style={{ flex: 1, minWidth: 240 }} />
          <select value={category} onChange={e => setCategory(e.target.value)} style={{ minWidth: 160 }}>
            <option>All</option>
            <option>Athlete</option>
            <option>Comedian</option>
            <option>Musician</option>
            <option>Actor</option>
            <option>Gamer</option>
            <option>Other</option>
          </select>
          <input type="number" value={maxPrice} onChange={e => setMaxPrice(e.target.value === '' ? '' : Number(e.target.value))} placeholder="Max price $" style={{ width: 140 }} />
        </div>
      </div>
      <div className="grid">
        {filtered.map(c => <CreatorCard key={c.id} creator={c} />)}
        {filtered.length === 0 && <div className="muted">No results</div>}
      </div>
    </div>
  );
}


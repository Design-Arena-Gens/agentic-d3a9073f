 'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function BookingForm({ creatorId, priceUsd }: { creatorId: string; priceUsd: number }) {
  const router = useRouter();
  const [toName, setToName] = useState('');
  const [fromName, setFromName] = useState('');
  const [occasion, setOccasion] = useState('Birthday');
  const [instructions, setInstructions] = useState('');
  const [deliveryEmail, setDeliveryEmail] = useState('');
  const [isForSomeoneElse, setIsForSomeoneElse] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch('/api/requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          creatorId,
          toName,
          fromName,
          occasion,
          instructions,
          deliveryEmail,
          isForSomeoneElse
        })
      });
      if (!res.ok) {
        throw new Error(`Request failed: ${res.status}`);
      }
      const data = await res.json();
      router.push(`/success?id=${encodeURIComponent(data.id)}&price=${priceUsd}`);
    } catch (err: any) {
      setError(err.message ?? 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={onSubmit}>
      {error && <div className="success" style={{ borderColor: '#8a2b2b', background: 'rgba(138,43,43,0.15)', color: '#f7c8c8', marginBottom: 12 }}>{error}</div>}
      <div className="field">
        <label>Who is this for?</label>
        <div className="row">
          <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <input type="radio" checked={isForSomeoneElse} onChange={() => setIsForSomeoneElse(true)} />
            Someone else
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <input type="radio" checked={!isForSomeoneElse} onChange={() => setIsForSomeoneElse(false)} />
            Myself
          </label>
        </div>
      </div>
      <div className="field">
        <label>Recipient name</label>
        <input value={toName} onChange={e => setToName(e.target.value)} placeholder="e.g. Alex" required />
      </div>
      <div className="field">
        <label>Your name</label>
        <input value={fromName} onChange={e => setFromName(e.target.value)} placeholder="e.g. Taylor" required />
      </div>
      <div className="field">
        <label>Occasion</label>
        <select value={occasion} onChange={e => setOccasion(e.target.value)}>
          <option>Birthday</option>
          <option>Congrats</option>
          <option>Roast</option>
          <option>Motivation</option>
          <option>Other</option>
        </select>
      </div>
      <div className="field">
        <label>Instructions for the creator</label>
        <textarea value={instructions} onChange={e => setInstructions(e.target.value)} placeholder="Share key details, inside jokes, pronunciation, and tone." required />
      </div>
      <div className="field">
        <label>Delivery email</label>
        <input type="email" value={deliveryEmail} onChange={e => setDeliveryEmail(e.target.value)} placeholder="you@example.com" required />
      </div>
      <button className="btn primary" disabled={submitting} type="submit">
        {submitting ? 'Submitting...' : `Request for $${priceUsd}`}
      </button>
    </form>
  );
}


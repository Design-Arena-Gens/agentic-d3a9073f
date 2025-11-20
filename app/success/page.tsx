import { redirect } from 'next/navigation';

export default function SuccessPage({ searchParams }: { searchParams: { id?: string; price?: string } }) {
  const id = searchParams.id;
  const price = searchParams.price;
  if (!id) {
    redirect('/');
  }
  return (
    <div className="stack-md">
      <h1>Request received</h1>
      <div className="success">
        Your booking request ID is <strong>{id}</strong>. We?ll notify you by email once it?s delivered.
      </div>
      <p className="muted">You were charged ${price ?? '?'} (pre-auth hold) which will be captured when the video is delivered.</p>
      <a className="btn" href="/">Back to home</a>
    </div>
  );
}


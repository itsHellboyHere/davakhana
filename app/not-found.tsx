import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="wrap" style={{ paddingBlock: '96px', display: 'grid', gap: 20, justifyItems: 'start' }}>
      <h1 style={{ fontSize: '2.6rem' }}>This page isn’t here</h1>
      <p>The link may be old. The medicine list is up to date.</p>
      <Link className="btn" href="/medicines"><span>See all medicines</span></Link>
    </div>
  );
}

import Link from 'next/link';
export default function NotFound(){return <section className="not-found wrap"><span className="small-label">A wrong turn</span><h1>Nothing in<br/><em>this corner.</em></h1><p>Even little rooms can have a misplaced door.</p><Link className="primary-link" href="/">Back to the room →</Link></section>}

import Link from 'next/link';

export default function NotFound() {
  return <main style={{minHeight:'100vh',display:'grid',placeItems:'center',fontFamily:'system-ui',background:'#f6f8fc',color:'#17243d'}}><section style={{textAlign:'center'}}><p style={{color:'#2463eb',fontWeight:700,letterSpacing:1}}>KMRL INTELLIGENT DOCS</p><h1>Page not found</h1><p>The requested document workspace could not be found.</p><Link href="/dashboard" style={{color:'#2463eb',fontWeight:700}}>Return to dashboard</Link></section></main>;
}

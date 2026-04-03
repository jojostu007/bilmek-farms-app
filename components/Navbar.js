import Link from 'next/link'

export default function Navbar() {
  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '20px 24px', background: '#111', color: '#D4AF37' }}>
      <Link href="/" style={{ color: '#D4AF37', textDecoration: 'none', fontWeight: '700' }}>BILMEK FARMS</Link>
      <div style={{ display: 'flex', gap: '16px' }}>
        <Link href="/products" style={{ color: '#fff', textDecoration: 'none' }}>Products</Link>
        <Link href="/cart" style={{ color: '#fff', textDecoration: 'none' }}>Cart</Link>
      </div>
    </nav>
  )
}

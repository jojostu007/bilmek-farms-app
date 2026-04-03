import Navbar from '../components/Navbar'
import Cart from '../components/Cart'

export default function CartPage() {
  return (
    <div>
      <Navbar />
      <main style={{ padding: '24px', background: '#000', minHeight: '100vh', color: '#fff' }}>
        <h1 style={{ color: '#D4AF37' }}>Your Cart</h1>
        <Cart />
      </main>
    </div>
  )
}

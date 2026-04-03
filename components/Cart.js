export default function Cart() {
  const items = [
    { id: 1, name: 'Premium Avocado', price: 1200, quantity: 1 },
    { id: 2, name: 'Organic Tomato', price: 450, quantity: 2 }
  ]

  return (
    <div style={{ marginTop: '24px', background: '#111', padding: '24px', borderRadius: '16px' }}>
      {items.map(item => (
        <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
          <div>
            <h3 style={{ margin: 0, color: '#D4AF37' }}>{item.name}</h3>
            <p style={{ margin: '4px 0 0' }}>Qty: {item.quantity}</p>
          </div>
          <p style={{ margin: 0 }}>KES {item.price * item.quantity}</p>
        </div>
      ))}
      <button style={{ marginTop: '16px', padding: '12px 24px', border: 'none', borderRadius: '8px', background: '#D4AF37', color: '#000' }}>
        Checkout
      </button>
    </div>
  )
}

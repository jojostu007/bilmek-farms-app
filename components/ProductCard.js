export default function ProductCard({ product }) {
  return (
    <div style={{ background: '#111', border: '1px solid #333', borderRadius: '12px', overflow: 'hidden' }}>
      <div style={{ height: '180px', background: '#222', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <img src={product.image} alt={product.name} style={{ maxHeight: '100%', width: 'auto' }} />
      </div>
      <div style={{ padding: '16px' }}>
        <h2 style={{ margin: 0, color: '#D4AF37' }}>{product.name}</h2>
        <p style={{ margin: '8px 0 0', color: '#fff' }}>KES {product.price}</p>
      </div>
    </div>
  )
}
rm -rf .next
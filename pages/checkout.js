import { supabase } from '../lib/supabase'

export default function Checkout() {

  async function placeOrder() {
    await supabase.from('orders').insert([{
      customer_name: "Test User",
      phone: "0700000000",
      location: "Kenya",
      total: 1000
    }])

    alert("Order placed")
  }

  return (
    <div>
      <h1>Checkout</h1>
      <button onClick={placeOrder}>Place Order</button>
    </div>
  )
}
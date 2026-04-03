import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export default function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    const { data } = await supabase.from("products").select("*");
    setProducts(data);
  }

  return (
    <div style={{ padding: "40px" }}>
      <h1>Products</h1>

      {products.map((p) => (
        <div key={p.id} style={{ marginBottom: "20px" }}>
          <h2>{p.name}</h2>
          <p>{p.price} USD</p>
          <button>Add to Cart</button>
        </div>
      ))}
    </div>
  );
}

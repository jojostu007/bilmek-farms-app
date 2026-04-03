import Link from "next/link";

export default function Home() {
  return (
    <div style={{ textAlign: "center", padding: "100px" }}>
      <h1>BILMEK FARMS</h1>
      <p>Luxury Export Fresh Produce</p>

      <Link href="/products">
        <button>Shop Now</button>
      </Link>
    </div>
  );
}

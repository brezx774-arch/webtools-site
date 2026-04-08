import Link from "next/link";

export default function Header() {
  return (
    <header style={{ padding: "16px 24px", borderBottom: "1px solid #eee" }}>
      <nav style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        <Link href="/">Home</Link>
        <Link href="/tools">Tools</Link>
        <Link href="/blog">Blog</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
      </nav>
    </header>
  );
}
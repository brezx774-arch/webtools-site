import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{ padding: "24px", borderTop: "1px solid #eee", marginTop: 40 }}>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        <Link href="/privacy-policy">Privacy Policy</Link>
        <Link href="/terms">Terms</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
      </div>
      <p style={{ marginTop: 12 }}>© 2026 WebTools Site</p>
    </footer>
  );
}
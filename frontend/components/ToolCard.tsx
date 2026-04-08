import Link from "next/link";

export default function ToolCard({ name, description, slug }: { name: string; description: string; slug: string }) {
  return (
    <Link
      href={`/tools/${slug}`}
      style={{
        display: "block",
        border: "1px solid #ddd",
        padding: 16,
        borderRadius: 10,
        textDecoration: "none",
        color: "inherit"
      }}
    >
      <h3>{name}</h3>
      <p>{description}</p>
    </Link>
  );
}
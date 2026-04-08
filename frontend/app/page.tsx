import ToolCard from "@/components/ToolCard";
import AdPlaceholder from "@/components/AdPlaceholder";
import { tools } from "@/lib/tools";

export default function HomePage() {
  return (
    <div>
      <h1>Free Web & Network Tools</h1>
      <p>Use free tools to check IPs, DNS records, ports, headers, and website status.</p>

      <AdPlaceholder />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
        {tools.map((tool) => (
          <ToolCard key={tool.slug} {...tool} />
        ))}
      </div>
    </div>
  );
}
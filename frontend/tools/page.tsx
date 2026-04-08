import ToolCard from "@/components/ToolCard";
import { tools } from "@/lib/tools";

export default function ToolsPage() {
  return (
    <div>
      <h1>All Tools</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
        {tools.map((tool) => (
          <ToolCard key={tool.slug} {...tool} />
        ))}
      </div>
    </div>
  );
}
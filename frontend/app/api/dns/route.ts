import { NextRequest, NextResponse } from "next/server";
import dns from "dns/promises";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const host = searchParams.get("host");
  const type = (searchParams.get("type") || "A").toUpperCase();

  if (!host) return NextResponse.json({ error: "Missing host" }, { status: 400 });

  try {
    let result: any;

    switch (type) {
      case "A":
        result = await dns.resolve4(host);
        break;
      case "AAAA":
        result = await dns.resolve6(host);
        break;
      case "MX":
        result = await dns.resolveMx(host);
        break;
      case "NS":
        result = await dns.resolveNs(host);
        break;
      case "TXT":
        result = await dns.resolveTxt(host);
        break;
      default:
        return NextResponse.json({ error: "Unsupported type" }, { status: 400 });
    }

    return NextResponse.json({ host, type, result });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
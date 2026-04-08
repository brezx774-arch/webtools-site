import { NextRequest, NextResponse } from "next/server";
import { exec } from "child_process";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const host = searchParams.get("host");

  if (!host) return NextResponse.json({ error: "Missing host" }, { status: 400 });

  return new Promise((resolve) => {
    exec(`ping -c 2 ${host}`, { timeout: 5000 }, (error, stdout, stderr) => {
      if (error) {
        resolve(NextResponse.json({ error: stderr || error.message }, { status: 500 }));
      } else {
        resolve(NextResponse.json({ host, output: stdout }));
      }
    });
  });
}
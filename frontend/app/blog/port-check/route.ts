import { NextRequest, NextResponse } from "next/server";
import net from "net";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const host = searchParams.get("host");
  const port = parseInt(searchParams.get("port") || "", 10);

  if (!host || !port) {
    return NextResponse.json({ error: "Missing host or port" }, { status: 400 });
  }

  return new Promise((resolve) => {
    const socket = new net.Socket();
    let open = false;

    socket.setTimeout(3000);

    socket.on("connect", () => {
      open = true;
      socket.destroy();
    });

    socket.on("timeout", () => socket.destroy());
    socket.on("error", () => socket.destroy());

    socket.on("close", () => {
      resolve(NextResponse.json({ host, port, open }));
    });

    socket.connect(port, host);
  });
}
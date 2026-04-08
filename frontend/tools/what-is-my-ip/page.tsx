"use client";

import { useEffect, useState } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";

export default function WhatIsMyIPPage() {
  const [ip, setIp] = useState("Loading...");

  useEffect(() => {
    fetch("/api/ip")
      .then((r) => r.json())
      .then((d) => setIp(d.ip || "Unavailable"))
      .catch(() => setIp("Unavailable"));
  }, []);

  return (
    <div>
      <h1>What Is My IP</h1>
      <p>Your public IP address:</p>
      <h2>{ip}</h2>
      <AdPlaceholder />
      <p>This tool detects the public IP address seen by the server.</p>
    </div>
  );
}
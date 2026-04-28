export function parseRos(rosText: string) {
  const lines = rosText
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  return lines.map((line) => {
    const colonIdx = line.indexOf(":");
    if (colonIdx === -1) return { system: line, items: [] as { label: string; positive: boolean }[] };

    const system = line.slice(0, colonIdx).trim();
    const rest = line.slice(colonIdx + 1).trim();

    const items = rest.split(",").map((seg) => {
      const positive = seg.includes("✓");
      const label = seg.replace(/[✓✗]/g, "").trim();
      return { label, positive };
    });

    return { system, items };
  });
}

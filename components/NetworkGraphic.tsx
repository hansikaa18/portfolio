export default function NetworkGraphic() {
  // Nodes loosely modeled on a federated-learning topology: a coordinator
  // with peer nodes reporting in — a quiet nod to the trust-score research.
  const nodes = [
    { id: "core", x: 210, y: 130, r: 7 },
    { id: "a", x: 60, y: 40, r: 4 },
    { id: "b", x: 340, y: 30, r: 4 },
    { id: "c", x: 30, y: 190, r: 4 },
    { id: "d", x: 380, y: 200, r: 4 },
    { id: "e", x: 130, y: 250, r: 4 },
    { id: "f", x: 290, y: 250, r: 4 },
    { id: "g", x: 210, y: 20, r: 3.5 },
  ];
  const core = nodes[0];
  const peers = nodes.slice(1);

  return (
    <svg
      viewBox="0 0 420 280"
      className="h-full w-full"
      aria-hidden="true"
      role="presentation"
    >
      <g stroke="var(--accent)" strokeWidth="1">
        {peers.map((n, i) => (
          <line
            key={n.id}
            x1={core.x}
            y1={core.y}
            x2={n.x}
            y2={n.y}
            opacity={0.22}
            strokeDasharray="4 5"
            style={{
              animation: `draw-line 2.4s ease-out ${i * 0.12}s both`,
            }}
          />
        ))}
      </g>
      {peers.map((n, i) => (
        <circle
          key={n.id}
          cx={n.x}
          cy={n.y}
          r={n.r}
          fill="var(--accent)"
          style={{
            animation: `node-pulse 3.2s ease-in-out ${i * 0.3}s infinite`,
          }}
        />
      ))}
      <circle cx={core.x} cy={core.y} r={core.r} fill="var(--accent-ink)" />
      <circle
        cx={core.x}
        cy={core.y}
        r={core.r + 5}
        fill="none"
        stroke="var(--accent)"
        strokeWidth="1"
        opacity="0.35"
      />
    </svg>
  );
}

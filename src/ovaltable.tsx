import React from "react";

type EllipseTableProps = {
  playerCount: number; // 2–10
};

export default function EllipseTable({ playerCount }: EllipseTableProps) {
  const width = 900;
  const height = 600;
  const centerX = width / 2;
  const centerY = height / 2;

  const rx = width / 2 - 40; // horizontal radius
  const ry = height / 2 - 40; // vertical radius

  const cardWidth = 48;
  const cardHeight = 72;
  const disToBorder = 80;

  const players = Array.from({ length: playerCount });

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900">
      <svg width={width} height={height} style={{ overflow: "visible" }}>
        <ellipse
          cx={centerX}
          cy={centerY}
          rx={rx}
          ry={ry}
          fill="#14532d"
          stroke="#0f766e"
          strokeWidth="6"
        />

        {players.map((_, i) => {
          const angle = (2 * Math.PI * i) / playerCount - Math.PI / 2;

          const x = centerX - (rx - disToBorder) * Math.cos(angle) ;
          const y = centerY - (ry - disToBorder) * Math.sin(angle) ;

          const angleDeg = (angle * 180) / Math.PI + 90;

          if (i === 0) {
            // Player 1: render 2 cards symmetrically
            const spacing = 10; // horizontal offset between cards

            return (
              <g
                key={i}
                transform={`translate(${x}, ${y}) rotate(${angleDeg})`}
              >
                {/* Left card */}
                <rect
                  x={-cardWidth - spacing / 2}
                  y={-cardHeight / 2}
                  width={cardWidth}
                  height={cardHeight}
                  rx={8}
                  ry={8}
                  fill="white"
                  stroke="#1e293b"
                  strokeWidth={2}
                />
                {/* Right card */}
                <rect
                  x={spacing / 2}
                  y={-cardHeight / 2}
                  width={cardWidth}
                  height={cardHeight}
                  rx={8}
                  ry={8}
                  fill="white"
                  stroke="#1e293b"
                  strokeWidth={2}
                />
              </g>
            );
          }

          return (
            <g key={i} transform={`translate(${x}, ${y}) rotate(${angleDeg})`}>
              <rect
                x={-cardWidth / 2}
                y={-cardHeight / 2}
                width={cardWidth}
                height={cardHeight}
                rx={8}
                ry={8}
                fill="white"
                stroke="#1e293b"
                strokeWidth={2}
              />
              <text
                x={0}
                y={4}
                textAnchor="middle"
                fontSize="14"
                fill="#000"
                fontWeight="bold"
              >
                P{i + 1}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

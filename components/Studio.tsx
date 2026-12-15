"use client";
import {useId} from "react";
import {containers,crystals,studioSummary,type StudioConfig} from "@/lib/studio";
// Read-only renderer for previously saved shopping bags.
export function GardenPreview({ config }: { config: StudioConfig }) {
  const gradientId = useId();
  const container = containers.find((c) => c.id === config.container)!;
  const colors = [config.main, ...config.auxiliary].map(
    (id) => crystals.find((c) => c.id === id)!.color,
  );
  return (
    <div className="garden-preview">
      <svg
        viewBox="0 0 500 420"
        role="img"
        aria-label={`组合预览：${studioSummary(config)}`}
      >
        <defs>
          <linearGradient id={gradientId} x2="0" y2="1">
            <stop stopColor={container.color} />
            <stop offset="1" stopColor="#817766" />
          </linearGradient>
        </defs>
        <ellipse cx="250" cy="355" rx="165" ry="17" fill="#443e3015" />
        <path
          d="M82 270 Q90 360 250 363 Q410 360 418 270Z"
          fill={`url(#${gradientId})`}
        />
        <ellipse
          cx="250"
          cy="270"
          rx="168"
          ry="40"
          fill={container.color}
          stroke="#7f7969"
          strokeWidth="1"
        />
        <ellipse cx="250" cy="267" rx="151" ry="30" fill="#d9cfb9" />
        {colors.map((color, i) => (
          <g
            key={i}
            transform={`translate(${165 + i * 75},${i === 0 ? 70 : 140})`}
          >
            <path
              d="M0 175 V30 L24 0 L50 30 V175Z"
              fill={color}
              stroke="#6e746b"
              strokeWidth="1"
            />
            <path d="M24 0 V175 L50 160 V30Z" fill="#ffffff30" />
            <path d="M0 30 L24 42 L50 30" fill="none" stroke="#ffffff60" />
          </g>
        ))}
        {config.decoration === "air" && (
          <g stroke="#7b8e62" strokeWidth="4" fill="none">
            {[0, 1, 2, 3, 4].map((i) => (
              <path
                key={i}
                d={`M325 267 Q${280 + i * 28} ${100 + i * 12} ${260 + i * 32} 190`}
              />
            ))}
          </g>
        )}
        {config.decoration === "flowers" && (
          <g stroke="#bca282" fill="#e3cfba">
            {[0, 1, 2].map((i) => (
              <g key={i}>
                <path d={`M330 270 L${320 + i * 22} ${150 + i * 14}`} />
                <circle cx={320 + i * 22} cy={150 + i * 14} r="8" />
              </g>
            ))}
          </g>
        )}
        {config.decoration === "gravel" &&
          [0, 1, 2, 3, 4].map((i) => (
            <ellipse
              key={i}
              cx={150 + i * 40}
              cy={279 + (i % 2) * 7}
              rx="12"
              ry="6"
              fill="#b3a28b"
            />
          ))}
      </svg>
      <span>组合预览 · 搭配效果示意</span>
    </div>
  );
}

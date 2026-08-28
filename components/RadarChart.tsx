'use client';

import React from 'react';
import { CognitiveVector } from '../lib/types';

interface RadarChartProps {
  vector: CognitiveVector;
  size?: number;
  showLabels?: boolean;
}

export function RadarChart({ vector, size = 320, showLabels = true }: RadarChartProps) {
  const center = size / 2;
  const radius = size * 0.38;

  const axes = [
    { label: 'Decision Velocity', value: vector.decisionVelocity },
    { label: 'Stress Threshold', value: vector.stressThreshold },
    { label: 'Risk Appetite', value: vector.riskTolerance },
    { label: 'Systemic Rigor', value: vector.systemicThinking },
    { label: 'Empathy Attunement', value: vector.emotionalAttunement }
  ];

  const totalAxes = axes.length;
  const angleStep = (2 * Math.PI) / totalAxes;

  // Compute polygon points for concentric background grid levels (20%, 40%, 60%, 80%, 100%)
  const gridLevels = [0.2, 0.4, 0.6, 0.8, 1.0];

  const getCoordinates = (angle: number, distance: number) => {
    const x = center + distance * Math.sin(angle);
    const y = center - distance * Math.cos(angle);
    return { x, y };
  };

  // Compute vector polygon points
  const points = axes.map((axis, i) => {
    const angle = i * angleStep;
    const distance = (axis.value / 100) * radius;
    return getCoordinates(angle, distance);
  });

  const polygonPath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z';

  return (
    <div className="relative flex flex-col items-center justify-center">
      <svg width={size} height={size} className="overflow-visible">
        {/* Background Radial Glow */}
        <defs>
          <radialGradient id="radarGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="polygonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.25" />
          </linearGradient>
        </defs>

        {/* Ambient Center Glow */}
        <circle cx={center} cy={center} r={radius * 0.9} fill="url(#radarGlow)" />

        {/* Concentric Grid Polygons */}
        {gridLevels.map((lvl, idx) => {
          const gridPoints = Array.from({ length: totalAxes }).map((_, i) => {
            const angle = i * angleStep;
            return getCoordinates(angle, radius * lvl);
          });
          const pathStr = gridPoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z';
          return (
            <path
              key={idx}
              d={pathStr}
              fill="none"
              stroke="#222230"
              strokeWidth="1"
              strokeDasharray={lvl === 1.0 ? 'none' : '2,3'}
            />
          );
        })}

        {/* Radial Axis Lines */}
        {axes.map((_, i) => {
          const angle = i * angleStep;
          const { x, y } = getCoordinates(angle, radius);
          return (
            <line
              key={i}
              x1={center}
              y1={center}
              x2={x}
              y2={y}
              stroke="#262636"
              strokeWidth="1"
            />
          );
        })}

        {/* Value Polygon */}
        <path
          d={polygonPath}
          fill="url(#polygonGrad)"
          stroke="#10b981"
          strokeWidth="2"
          className="transition-all duration-700 ease-out"
        />

        {/* Vertices Dots */}
        {points.map((p, i) => (
          <g key={i}>
            <circle
              cx={p.x}
              cy={p.y}
              r="4.5"
              className="fill-emerald-400 stroke-[#050507] stroke-2 shadow-[0_0_8px_#10b981]"
            />
            <circle
              cx={p.x}
              cy={p.y}
              r="1.5"
              className="fill-white"
            />
          </g>
        ))}

        {/* Labels */}
        {showLabels && axes.map((axis, i) => {
          const angle = i * angleStep;
          const labelCoords = getCoordinates(angle, radius + 24);
          const isTop = i === 0;
          const isBottom = i === 2 || i === 3;
          const textAnchor = angle === 0 ? 'middle' : Math.sin(angle) > 0 ? 'start' : 'end';

          return (
            <g key={i}>
              <text
                x={labelCoords.x}
                y={labelCoords.y}
                textAnchor={textAnchor}
                className="fill-zinc-400 text-[10px] font-mono font-medium tracking-tight"
                dominantBaseline="central"
              >
                {axis.label}
              </text>
              <text
                x={labelCoords.x}
                y={labelCoords.y + 11}
                textAnchor={textAnchor}
                className="fill-emerald-400 text-[11px] font-mono font-bold"
                dominantBaseline="central"
              >
                {axis.value}%
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

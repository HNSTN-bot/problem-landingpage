import { useEffect, useState } from "react";
import { motion } from "motion/react";

interface AirParticle {
  id: number;
  x: number;
  y: number;
  delay: number;
  duration: number;
  opacity: number;
}

function generateParticles(count: number): AirParticle[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 2,
    duration: 1.5 + Math.random() * 2,
    opacity: 0.3 + Math.random() * 0.7,
  }));
}

function ConventionalTower({ mode }: { mode: "supply" | "exhaust" }) {
  const isSupply = mode === "supply";
  const [particles] = useState(() => generateParticles(20));

  return (
    <div className="relative w-full aspect-[3/4] max-w-[280px] mx-auto">
      <svg viewBox="0 0 200 300" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        {/* Tower body */}
        <rect x="50" y="40" width="100" height="240" rx="4" fill="#e8e8e8" stroke="#ccc" strokeWidth="1.5" />
        
        {/* Louvers */}
        {[0, 1, 2, 3, 4].map((i) => {
          const y = 60 + i * 45;
          const isActive = isSupply ? i >= 3 : i <= 1;
          return (
            <g key={i}>
              <rect x="55" y={y} width="90" height="8" rx="2"
                fill={isActive ? "#e30613" : "#d5d5d5"}
                stroke={isActive ? "#e30613" : "#bbb"}
                strokeWidth="1"
              />
              {isActive && (
                <text x="100" y={y + 6.5} textAnchor="middle" fill="white" fontSize="5" fontFamily="monospace">
                  AKTIV
                </text>
              )}
              {!isActive && (
                <text x="100" y={y + 6.5} textAnchor="middle" fill="#999" fontSize="5" fontFamily="monospace">
                  INAKTIV
                </text>
              )}
            </g>
          );
        })}

        {/* Airflow arrows - chaotic, concentrated on active louvers only */}
        {particles.map((p) => {
          const activeLouverIndex = isSupply ? (3 + p.id % 2) : (p.id % 2);
          const louverY = 60 + activeLouverIndex * 45;
          const startX = isSupply ? 0 : 155;
          const endX = isSupply ? 45 : 210;
          const yOffset = (Math.random() - 0.5) * 16;
          return (
            <motion.circle
              key={p.id}
              r="2.5"
              fill="#e30613"
              opacity={0}
              animate={{
                cx: [startX, (startX + endX) / 2, endX],
                cy: [louverY + 4 + yOffset, louverY + 4 + yOffset * 1.5, louverY + 4 + yOffset * 2.5],
                opacity: [0, p.opacity * 0.8, 0],
              }}
              transition={{
                duration: p.duration * 0.35,
                delay: p.delay * 0.3,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          );
        })}

        {/* Pressure warning indicators */}
        <motion.g
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <circle cx="100" cy="25" r="10" fill="#e30613" opacity="0.15" />
          <text x="100" y="28" textAnchor="middle" fill="#e30613" fontSize="10">!</text>
        </motion.g>

        {/* Label */}
        <text x="100" y="296" textAnchor="middle" fill="#999" fontSize="8" fontFamily="sans-serif">
          KONVENTIONELL (ALLE HERSTELLER)
        </text>
      </svg>

      {/* Noise waves animation */}
      <div className="absolute top-2 right-0 translate-x-full">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-4 h-4 border border-[#e30613] rounded-full absolute"
            style={{ top: 0, right: -8 }}
            animate={{
              scale: [1, 2.5],
              opacity: [0.6, 0],
            }}
            transition={{
              duration: 1.5,
              delay: i * 0.5,
              repeat: Infinity,
            }}
          />
        ))}
      </div>
    </div>
  );
}

function AirRevolutionTower({ mode }: { mode: "supply" | "exhaust" }) {
  const isSupply = mode === "supply";
  const [particles] = useState(() => generateParticles(30));

  return (
    <div className="relative w-full aspect-[3/4] max-w-[280px] mx-auto">
      <svg viewBox="0 0 200 300" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        {/* Tower body */}
        <rect x="50" y="40" width="100" height="240" rx="4" fill="#edf7ee" stroke="#4caf5044" strokeWidth="1.5" />
        
        {/* Louvers - all active */}
        {[0, 1, 2, 3, 4].map((i) => {
          const y = 60 + i * 45;
          return (
            <g key={i}>
              <rect x="55" y={y} width="90" height="8" rx="2"
                fill="#c8e6c9"
                stroke="#4caf50"
                strokeWidth="1"
              />
              <motion.rect
                x="55" y={y} width="90" height="8" rx="2"
                fill="#4caf50"
                opacity={0}
                animate={{ opacity: [0, 0.3, 0] }}
                transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
              />
              <text x="100" y={y + 6.5} textAnchor="middle" fill="#2e7d32" fontSize="5" fontFamily="monospace">
                AKTIV
              </text>
            </g>
          );
        })}

        {/* Airflow arrows - smooth, evenly distributed */}
        {particles.map((p) => {
          const louverIndex = p.id % 5;
          const louverY = 60 + louverIndex * 45;
          const startX = isSupply ? 0 : 155;
          const endX = isSupply ? 45 : 210;
          const yOffset = (Math.random() - 0.5) * 8;
          return (
            <motion.circle
              key={p.id}
              r="2"
              fill="#4caf50"
              opacity={0}
              animate={{
                cx: [startX, (startX + endX) / 2, endX],
                cy: [louverY + 4 + yOffset, louverY + 4 + yOffset, louverY + 4 + yOffset],
                opacity: [0, p.opacity * 0.6, 0],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          );
        })}

        {/* Check mark */}
        <circle cx="100" cy="25" r="10" fill="#4caf50" opacity="0.15" />
        <text x="100" y="29" textAnchor="middle" fill="#4caf50" fontSize="12">&#10003;</text>

        {/* Label */}
        <text x="100" y="296" textAnchor="middle" fill="#4caf50" fontSize="8" fontFamily="sans-serif">
          AIR REVOLUTION
        </text>
      </svg>
    </div>
  );
}

interface TowerComparisonProps {
  mode: "supply" | "exhaust";
}

export function TowerComparison({ mode }: TowerComparisonProps) {
  const isSupply = mode === "supply";
  const title = isSupply ? "Außenluft" : "Fortluft";
  const description = isSupply
    ? "Frischluft wird ins Gebäude geführt"
    : "Verbrauchte Luft wird aus dem Gebäude abgeführt";

  return (
    <div className="w-full">
      <div className="text-center mb-8">
        <p className="text-muted-foreground text-sm">{description}</p>
      </div>

      <div className="grid grid-cols-2 gap-4 md:gap-8">
        {/* Conventional */}
        <div className="relative">
          <div className="bg-[#e30613]/5 border border-[#e30613]/15 rounded-xl p-4 md:p-6">
            <ConventionalTower mode={mode} />
            <div className="mt-4 space-y-2">
              <div className="flex items-center gap-2 text-sm text-[#e30613]">
                <span>&#10007;</span>
                <span>Nur ein Bruchteil der Lamellen aktiv</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-[#e30613]">
                <span>&#10007;</span>
                <span>Ungleichmäßige Verteilung</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-[#e30613]">
                <span>&#10007;</span>
                <span>Erhöhter Schall & Druck</span>
              </div>
            </div>
          </div>
        </div>

        {/* Air Revolution */}
        <div className="relative">
          <div className="bg-[#4caf50]/5 border border-[#4caf50]/15 rounded-xl p-4 md:p-6">
            <AirRevolutionTower mode={mode} />
            <div className="mt-4 space-y-2">
              <div className="flex items-center gap-2 text-sm text-[#4caf50]">
                <span>&#10003;</span>
                <span>Alle Lamellen gleichmäßig durchströmt</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-[#4caf50]">
                <span>&#10003;</span>
                <span>Optimale Strömungsverteilung</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-[#4caf50]">
                <span>&#10003;</span>
                <span>Minimaler Schall & Druck</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
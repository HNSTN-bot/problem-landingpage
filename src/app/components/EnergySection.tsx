import { motion, useInView } from "motion/react";
import { useRef } from "react";

interface BarData {
  label: string;
  conventional: { value: number; unit: string };
  airRevolution: { value: number; unit: string };
}

const data: BarData[] = [
  {
    label: "Energieverbrauch pro Jahr",
    conventional: { value: 100, unit: "%" },
    airRevolution: { value: 25, unit: "%" },
  },
];

function formatNumber(n: number): string {
  return n.toLocaleString("de-DE");
}

function AnimatedBar({
  percentage,
  color,
  delay,
}: {
  percentage: number;
  color: string;
  delay: number;
}) {
  return (
    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden mt-2">
      <motion.div
        className="h-full rounded-full"
        style={{ backgroundColor: color }}
        initial={{ width: 0 }}
        whileInView={{ width: `${percentage}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay, ease: "easeOut" }}
      />
    </div>
  );
}

function AnimatedNumber({
  value,
  unit,
  delay,
}: {
  value: number;
  unit: string;
  delay: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.5, delay }}
      style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700 }}
    >
      {inView ? formatNumber(value) : "0"} {unit}
    </motion.span>
  );
}

export function EnergySection() {
  return (
    <section className="py-20 md:py-32 bg-secondary/20">
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2
            className="text-3xl md:text-4xl tracking-tight"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
            }}
          >
            Was Effizienz in Zahlen bedeutet
          </h2>
        </motion.div>

        <div className="space-y-10">
          {data.map((row, rowIndex) => {
            const rowMax = Math.max(row.conventional.value, row.airRevolution.value);
            const convPercent =
              row.conventional.value > 0 && rowMax > 0
                ? (row.conventional.value / rowMax) * 100
                : 0;
            const arPercent =
              row.airRevolution.value > 0 && rowMax > 0
                ? (row.airRevolution.value / rowMax) * 100
                : 0;
            const delay = rowIndex * 0.2;

            return (
              <motion.div
                key={rowIndex}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay }}
              >
                <p className="text-sm text-muted-foreground mb-3">
                  {row.label}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Conventional */}
                  <div className="bg-white rounded-xl border border-border p-5">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        Herkömmlich
                      </span>
                      <span className="text-lg">
                        {row.conventional.value > 0 ? (
                          <AnimatedNumber
                            value={row.conventional.value}
                            unit={row.conventional.unit}
                            delay={delay + 0.3}
                          />
                        ) : (
                          <span
                            className="text-muted-foreground"
                            style={{
                              fontFamily: "'Space Grotesk', sans-serif",
                              fontWeight: 700,
                            }}
                          >
                            —
                          </span>
                        )}
                      </span>
                    </div>
                    {row.conventional.value > 0 ? (
                      <AnimatedBar
                        percentage={convPercent}
                        color="#e30613"
                        delay={delay + 0.3}
                      />
                    ) : (
                      <div className="w-full h-2 bg-gray-100 rounded-full mt-2" />
                    )}
                  </div>

                  {/* Air Revolution */}
                  <div className="bg-white rounded-xl border border-border p-5">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-[#4caf50]">
                        Air Revolution®
                      </span>
                      <span className="text-lg">
                        <AnimatedNumber
                          value={row.airRevolution.value}
                          unit={row.airRevolution.unit}
                          delay={delay + 0.5}
                        />
                      </span>
                    </div>
                    <AnimatedBar
                      percentage={arPercent}
                      color="#4caf50"
                      delay={delay + 0.5}
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* -62% highlight card */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-12 bg-white rounded-2xl border border-border p-10 text-center"
        >
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: 0.9,
              type: "spring",
              stiffness: 200,
            }}
          >
            <span
              className="text-5xl md:text-6xl text-[#4caf50]"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700,
              }}
            >
              −75%
            </span>
          </motion.div>
          <p
            className="mt-3"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
            }}
          >
            geringerer Energieverbrauch
          </p>
          <p className="text-sm text-muted-foreground mt-1">
            im direkten Vergleich mit konventioneller Technik aller Hersteller
          </p>
        </motion.div>
      </div>
    </section>
  );
}
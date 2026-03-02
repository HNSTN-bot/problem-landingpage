import { motion } from "motion/react";
import { Fuel } from "lucide-react";

export function CarAnalogy() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 md:p-10"
    >
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#e30613]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      
      <div className="relative">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-[#e30613]/10 flex items-center justify-center">
            <Fuel className="w-5 h-5 text-[#e30613]" />
          </div>
          <h3 className="text-lg text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Stellen Sie sich das mal so vor:
          </h3>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[#e30613]/10 border border-[#e30613]/30 rounded-xl p-6 text-center">
            <div className="text-5xl mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, color: "#e30613" }}>
              5 L
            </div>
            <div className="text-sm text-white/50">
              Verbrauch laut Datenblatt
            </div>
            <div className="mt-3 px-3 py-1 bg-[#e30613]/10 rounded-full inline-block">
              <span className="text-xs text-[#e30613]">VDI-Berechnung</span>
            </div>
          </div>

          <div className="bg-[#e30613]/10 border border-[#e30613]/30 rounded-xl p-6 text-center">
            <div className="text-5xl mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, color: "#e30613" }}>
              12 L
            </div>
            <div className="text-sm text-white/50">
              Verbrauch in der Realität
            </div>
            <div className="mt-3 px-3 py-1 bg-[#e30613]/10 rounded-full inline-block">
              <span className="text-xs text-[#e30613]">Tatsächliche Messung</span>
            </div>
          </div>
        </div>

        <p className="text-white/60 text-sm mt-6 text-center max-w-lg mx-auto">
          Würden Sie ein Auto kaufen, das laut Hersteller 5 Liter verbraucht, in Wirklichkeit aber 12 Liter schluckt?
          <span className="text-white"> Genau das passiert täglich bei Lüftungsanlagen.</span>
        </p>
      </div>
    </motion.div>
  );
}
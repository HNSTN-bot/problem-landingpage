import { ArrowRight, AlertTriangle } from "lucide-react";

const LOGO_URL = "https://lab-anlagenbau.de/wp-content/uploads/2022/11/logo.png";
const AR_AU_IMG = "https://lab-anlagenbau.de/wp-content/uploads/2026/03/AR_AU.png";
const KONV_AU_IMG = "https://lab-anlagenbau.de/wp-content/uploads/2026/03/Konv_AU.png";

export function PopupGraphic() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-[#f4f4f5] p-8">
      {/* Popup Card */}
      <div
        className="relative w-[920px] overflow-hidden rounded-2xl shadow-2xl"
        style={{ fontFamily: "'Arial', Helvetica, sans-serif" }}
      >
        {/* Top accent bar */}
        <div className="h-1.5 bg-gradient-to-r from-[#e30613] via-[#e30613] to-[#4caf50]" />

        {/* Main content area */}
        <div className="bg-white relative">
          {/* Subtle grid pattern overlay */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "radial-gradient(circle, #2d2d2d 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }}
          />

          <div className="relative px-10 pt-10 pb-8">
            {/* Header row: Logo + Badge */}
            <div className="flex items-center justify-between mb-8">
              <img src={LOGO_URL} alt="LAB Logo" className="h-10" />
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#e30613]/10 border border-[#e30613]/20">
                <AlertTriangle className="w-3.5 h-3.5 text-[#e30613]" />
                <span className="text-[11px] text-[#e30613]" style={{ fontWeight: 600 }}>
                  Branchenproblem aufgedeckt
                </span>
              </div>
            </div>

            {/* Headline */}
            <div className="mb-8">
              <p className="text-[#71717a] text-xs uppercase tracking-[3px] mb-3">
                Lüftungstürme · VDI-Berechnung
              </p>
              <h1
                className="text-[36px] text-[#2d2d2d] leading-[1.15] mb-3"
                style={{ fontWeight: 700 }}
              >
                Ihre Berechnung
                <br />
                <span className="text-[#e30613]">ist falsch.</span>
              </h1>
              <p className="text-[#71717a] text-[15px] leading-relaxed max-w-[420px]">
                60% der Lamellen bleiben inaktiv – das sagt keine VDI-Formel voraus.
                Wir beweisen es mit CFD-Simulation.
              </p>
            </div>

            {/* CFD Comparison */}
            <div className="flex gap-3 mb-8">
              {/* Konventionell */}
              <div className="flex-1 rounded-xl overflow-hidden border border-[#e4e4e7] bg-[#fafafa]">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={KONV_AU_IMG}
                    alt="Konventionelle Strömung (alle Hersteller)"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="flex items-center justify-center gap-1.5 py-2.5 bg-[#fafafa]">
                  <span className="text-[#e30613] text-lg leading-none" style={{ fontWeight: 700 }}>×</span>
                  <span className="text-[11px] text-[#71717a]" style={{ fontWeight: 600 }}>
                    Konventionell (alle Hersteller)
                  </span>
                </div>
              </div>

              {/* VS Divider */}
              <div className="flex items-center">
                <div className="w-8 h-8 rounded-full bg-[#f4f4f5] border border-[#e4e4e7] flex items-center justify-center">
                  <span className="text-[10px] text-[#a1a1aa]" style={{ fontWeight: 700 }}>VS</span>
                </div>
              </div>

              {/* Air Revolution */}
              <div className="flex-1 rounded-xl overflow-hidden border border-[#4caf50]/30 bg-[#fafafa]">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={AR_AU_IMG}
                    alt="Air Revolution Strömung"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="flex items-center justify-center gap-1.5 py-2.5 bg-[#fafafa]">
                  <span className="text-[#4caf50] text-lg leading-none" style={{ fontWeight: 700 }}>✓</span>
                  <span className="text-[11px] text-[#4caf50]" style={{ fontWeight: 600 }}>
                    Air Revolution
                  </span>
                </div>
              </div>
            </div>

            {/* Stats row */}
            <div className="flex gap-3 mb-8">
              {[
                { value: "60%", label: "Lamellen inaktiv" },
                { value: "3×", label: "höherer Druckverlust" },
                { value: "240%", label: "mehr Schall" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="flex-1 bg-[#fafafa] border border-[#e4e4e7] rounded-lg py-3 px-4 text-center"
                >
                  <div className="text-[22px] text-[#e30613] leading-none mb-1" style={{ fontWeight: 700 }}>
                    {stat.value}
                  </div>
                  <div className="text-[10px] text-[#a1a1aa]">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Footer */}
        <div className="bg-[#e30613] px-10 py-5 flex items-center justify-between">
          <div>
            <p className="text-white text-[15px]" style={{ fontWeight: 700 }}>
              Jetzt das ganze Problem verstehen
            </p>
            <p className="text-white/70 text-[12px] mt-0.5">
              Interaktive Vergleiche, Strömungsanimationen & CFD-Analyse
            </p>
          </div>
          <div className="flex items-center gap-2 bg-white/20 hover:bg-white/30 transition-colors rounded-xl px-5 py-3 cursor-pointer">
            <span className="text-white text-sm" style={{ fontWeight: 600 }}>Mehr erfahren</span>
            <ArrowRight className="w-4 h-4 text-white" />
          </div>
        </div>
      </div>
    </div>
  );
}
import { motion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowDown,
  CheckCircle2,
  XCircle,
  Volume2,
  Zap,
  Shield,
  BarChart3,
  ChevronRight,
  Mail,
  Phone,
} from "lucide-react";
import { TowerComparison } from "./components/TowerComparison";
import { AnimatedCounter } from "./components/AnimatedCounter";
import { CarAnalogy } from "./components/CarAnalogy";
import { EnergySection } from "./components/EnergySection";
import { FlowSimulation } from "./components/FlowSimulation";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import { EmailTeaser } from "./components/EmailTeaser";
import { PopupGraphic } from "./components/PopupGraphic";
import { WordPressTicker } from "./components/WordPressTicker";
import { WordPressButton } from "./components/WordPressButton";
import { EmailA4 } from "./components/EmailA4";
import img75Prozenteffizienter from "figma:asset/05ed0f22abf0602719d8b631033d8302f09abecf.png";

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const [showEmail, setShowEmail] = useState(false);
  const [showPopupGraphic, setShowPopupGraphic] = useState(false);
  const [showTicker, setShowTicker] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const [showA4, setShowA4] = useState(false);

  // Admin-Tools nur sichtbar mit ?admin in der URL
  const isAdmin = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("admin");

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);
  const [activeTab, setActiveTab] = useState<"supply" | "exhaust">("exhaust");

  const vergleichRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: vergleichProgress } = useScroll({
    target: vergleichRef,
    offset: ["start end", "end start"],
  });
  const videoOpacity = useTransform(vergleichProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);
  const leftX = useTransform(vergleichProgress, [0, 0.15, 0.85, 1], ["-100%", "5%", "5%", "-100%"]);
  const rightX = useTransform(vergleichProgress, [0, 0.15, 0.85, 1], ["100%", "-5%", "-5%", "100%"]);

  if (showPopupGraphic) {
    return (
      <div className="relative">
        <div className="sticky top-0 z-50 bg-white border-b border-[#e4e4e7] shadow-sm">
          <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
            <button
              onClick={() => setShowPopupGraphic(false)}
              className="flex items-center gap-2 text-sm text-[#71717a] hover:text-[#2d2d2d] transition-colors"
            >
              ← Zurück zur Landingpage
            </button>
            <span className="text-xs text-[#a1a1aa]">Rechtsklick → „Bild speichern unter" oder Screenshot (⌘+Shift+4)</span>
          </div>
        </div>
        <PopupGraphic />
      </div>
    );
  }

  if (showEmail) {
    return <EmailTeaser onBack={() => setShowEmail(false)} />;
  }

  if (showTicker) {
    return <WordPressTicker onBack={() => setShowTicker(false)} />;
  }

  if (showButton) {
    return <WordPressButton onBack={() => setShowButton(false)} />;
  }

  if (showA4) {
    return <EmailA4 onBack={() => setShowA4(false)} />;
  }

  return (
    <div ref={containerRef} className="relative min-h-screen bg-background text-foreground overflow-x-hidden" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
        <div className="h-20 flex items-center justify-between pl-0 pr-4 md:pr-8">
          <div className="flex items-center">
            <a href="https://www.lab-anlagenbau.de" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3">
              <img src="https://lab-anlagenbau.de/wp-content/uploads/2022/11/logo.png" alt="LAB Logo" className="h-16 md:h-20 ml-[20vw]" />
              <span className="text-sm md:text-base text-foreground whitespace-nowrap" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>LAB Lüftungs- &amp; Anlagenbau GmbH</span>
            </a>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://www.lab-anlagenbau.de"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 border border-border rounded-lg text-sm text-muted-foreground hover:text-foreground hover:border-primary/30 transition-colors"
            >
              Startseite
            </a>
            <a
              href="#kontakt"
              onClick={(e) => { e.preventDefault(); document.getElementById('kontakt')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm hover:bg-primary/90 transition-colors"
            >
              Kontakt aufnehmen
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <motion.section
        ref={heroRef}
        style={{ opacity: heroOpacity, scale: heroScale }}
        className="fixed inset-0 z-0 flex items-center justify-center pt-16"
      >
        {/* Background effects */}
        <div className="absolute inset-0 overflow-hidden z-0">
          <FlowSimulation />
        </div>

        <div className="relative max-w-5xl mx-auto px-4 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#e30613]/10 border border-[#e30613]/20 mb-8"
          >
            <AlertTriangle className="w-4 h-4 text-[#e30613]" />
            <span className="text-sm text-[#e30613]">Branchenproblem aufgedeckt</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-4xl sm:text-5xl md:text-7xl tracking-tight mb-6"
            style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, lineHeight: 1.1 }}
          >
            Ihre Berechnung
            <br />
            <span className="text-[#e30613]">ist falsch!</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
          >
            Die VDI-Formel für Lüftungstürme aller Hersteller ignoriert die reale Baugeometrie.
            Das Ergebnis: <span className="text-foreground">Zu hoher Druck, zu viel Lärm, zu viel Energieverbrauch.</span> Und kein Hersteller prüft es nach.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="#vergleich"
              onClick={(e) => { e.preventDefault(); document.getElementById('vergleich')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="group px-6 py-3 bg-primary text-primary-foreground rounded-xl text-sm flex items-center gap-2 hover:bg-primary/90 transition-all"
            >
              Das Problem verstehen
              <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
            </a>
            <a
              href="#loesung"
              onClick={(e) => { e.preventDefault(); document.getElementById('loesung')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="px-6 py-3 border border-border rounded-xl text-sm text-muted-foreground hover:text-foreground hover:border-primary/30 transition-all"
            >
              Zur Lösung
            </a>
          </motion.div>
        </div>
      </motion.section>

      {/* Spacer to push content below the fixed hero */}
      <div className="h-screen" />

      {/* Stats Bar */}
      <section className="relative z-10 py-16 border-y border-border bg-background">
        <div className="max-w-5xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <AnimatedCounter from={0} to={60} suffix="%" label="der Lamellen bleiben inaktiv" color="#e30613" />
            <AnimatedCounter from={0} to={240} suffix="%" label="höherer Schallpegel als berechnet" color="#e30613" />
            <AnimatedCounter from={0} to={3} suffix="x" label="höherer Druckverlust" color="#e30613" />
            <AnimatedCounter from={0} to={0} suffix="" prefix="" label="Hersteller, die es vorher prüfen" color="#e30613" />
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="relative z-10 py-20 md:py-32 bg-[#2d2d2d] text-white">
        <div className="max-w-5xl mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl tracking-tight mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700 }}>
              Das Problem: <span className="text-[#e30613]">Theorie ≠ Realität</span>
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              Planer berechnen Lüftungstürme nach VDI-Richtlinien. Diese Formeln gehen von einer
              <span className="text-white"> gleichmäßigen Strömungsverteilung</span> aus.
              In der Praxis verteilt sich die Luft jedoch bei <span className="text-white">allen konventionellen Lüftungstürmen – herstellerunabhängig</span> – ungleichmäßig über die Lamellen &ndash;
              mit gravierenden Folgen.
            </p>
          </motion.div>

          {/* Problem detail cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {[
              {
                icon: <Volume2 className="w-5 h-5" />,
                title: "Erhöhter Schallpegel",
                desc: "Die konzentrierte Strömung durch wenige aktive Lamellen erzeugt deutlich höhere Geräuschemissionen als berechnet.",
                color: "#e30613",
              },
              {
                icon: <Zap className="w-5 h-5" />,
                title: "Unnötiger Energieverbrauch",
                desc: "Höherer Druckverlust bedeutet mehr Ventilatorleistung. Die Betriebskosten steigen über die gesamte Lebensdauer massiv.",
                color: "#e30613",
              },
              {
                icon: <XCircle className="w-5 h-5" />,
                title: "Keine Nachprüfung",
                desc: "Kein konventioneller Hersteller – egal welcher Marke – prüft die tatsächliche Strömungsverteilung vor der Auslieferung.",
                color: "#e30613",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="bg-white/5 border border-white/10 rounded-xl p-6 hover:border-[#e30613]/30 transition-colors"
                style={{ "--item-color": item.color } as React.CSSProperties}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${item.color}15`, color: item.color }}
                >
                  {item.icon}
                </div>
                <h3 className="text-white mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{item.title}</h3>
                <p className="text-sm text-white/60">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Car Analogy */}
          <CarAnalogy />
        </div>
      </section>

      {/* Side-by-side Tower Comparison */}
      <section id="vergleich" className="relative z-10 py-20 md:py-32 bg-background" ref={vergleichRef}>
        {/* Side videos - fixed to viewport, fade in/out with scroll */}
        <motion.div
          style={{ opacity: videoOpacity, x: leftX }}
          className="fixed left-0 top-1/2 -translate-y-1/2 w-[300px] md:w-[380px] rounded-2xl overflow-hidden shadow-2xl border border-border z-0 hidden lg:block pointer-events-none"
        >
          <video
            key={`left-${activeTab}`}
            src={
              activeTab === "exhaust"
                ? "https://assets.honstein.studio/Assets/abluft_kv.mp4"
                : "https://assets.honstein.studio/Assets/zuluft_kv.mp4"
            }
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-4 right-4 bg-[#e30613]/90 text-white px-3 py-1 rounded-lg text-xs backdrop-blur-sm">
            Konventionell
          </div>
        </motion.div>

        <motion.div
          style={{ opacity: videoOpacity, x: rightX }}
          className="fixed right-0 top-1/2 -translate-y-1/2 w-[300px] md:w-[380px] rounded-2xl overflow-hidden shadow-2xl border border-border z-0 hidden lg:block pointer-events-none"
        >
          <video
            key={`right-${activeTab}`}
            src={
              activeTab === "exhaust"
                ? "https://assets.honstein.studio/Assets/abluft_AR.mp4"
                : "https://assets.honstein.studio/Assets/zuluft_AR.mp4"
            }
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 p-[0px] m-[0px]" />
          <div className="absolute bottom-4 left-4 bg-[#4caf50]/90 text-white px-3 py-1 rounded-lg text-xs backdrop-blur-sm">
            Air Revolution
          </div>
        </motion.div>

        <div className="max-w-5xl mx-auto px-4 md:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl tracking-tight mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700 }}>
              Konventionell vs. <span className="text-[#4caf50]">Air Revolution</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Konventionelle Lüftungstürme aller Hersteller im Vergleich mit der Air Revolution Technologie.
              Wählen Sie zwischen Außenluft- und Fortluft-Betrieb.
            </p>
          </motion.div>

          {/* Tab switcher */}
          <div className="flex flex-col items-center mb-12">
            <div className="relative inline-flex bg-secondary/80 rounded-2xl p-1.5 border border-border shadow-lg shadow-primary/5 backdrop-blur-sm">
              {/* Animated background pill */}
              <motion.div
                className="absolute top-1.5 bottom-1.5 rounded-xl bg-primary shadow-md shadow-primary/30"
                layout
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                style={{
                  left: activeTab === "supply" ? "6px" : "50%",
                  right: activeTab === "exhaust" ? "6px" : "50%",
                }}
              />
              <button
                onClick={() => setActiveTab("supply")}
                className={`relative z-10 px-8 py-3 rounded-xl text-sm text-center transition-colors duration-200 ${
                  activeTab === "supply"
                    ? "text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, minWidth: "140px" }}
              >
                Außenluft
              </button>
              <button
                onClick={() => setActiveTab("exhaust")}
                className={`relative z-10 px-8 py-3 rounded-xl text-sm text-center transition-colors duration-200 ${
                  activeTab === "exhaust"
                    ? "text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, minWidth: "140px" }}
              >
                Fortluft
              </button>
            </div>
            <p className="text-xs text-muted-foreground mt-3">Zwischen Außenluft und Fortluft umschalten</p>
          </div>

          {/* Animated tower comparison */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <TowerComparison mode={activeTab} />
          </motion.div>

          {/* Comparison table */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-16 overflow-hidden rounded-xl border border-border"
          >
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-secondary">
                  <th className="text-left p-4 text-muted-foreground">Kriterium</th>
                  <th className="text-center p-4 text-[#e30613]">Konventionell (alle Hersteller)</th>
                  <th className="text-center p-4 text-[#4caf50]">Air Revolution</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Aktive Lamellenfläche", "~40%", "100%"],
                  ["Strömungsverteilung", "Ungleichmäßig", "Gleichmäßig"],
                  ["Schallpegel (Praxis)", "Deutlich über Planung", "Wie berechnet"],
                  ["Druckverlust", "Bis zu 3x höher", "Wie simuliert"],
                  ["Strömungssimulation", "Nicht üblich", "Für jeden Turm"],
                  ["VDI konform", "Nein", "Ja"],
                ].map(([label, conv, air], i) => (
                  <tr key={i} className="border-t border-border hover:bg-secondary/50 transition-colors">
                    <td className="p-4 text-muted-foreground">{label}</td>
                    <td className="p-4 text-center text-[#e30613]/80">{conv}</td>
                    <td className="p-4 text-center text-[#4caf50]">{air}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* Solution Section */}
      <div className="relative z-10"><EnergySection /></div>

      <section id="loesung" className="relative z-10 py-20 md:py-32 bg-background">
        <div className="max-w-5xl mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#4caf50]/10 border border-[#4caf50]/20 mb-6">
              <Shield className="w-4 h-4 text-[#4caf50]" />
              <span className="text-sm text-[#4caf50]">Patentierte Technologie</span>
            </div>
            <h2 className="text-3xl md:text-4xl tracking-tight mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700 }}>
              Die Lösung: <span className="text-[#4caf50]">Air Revolution Lüftungsköpfe</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              LAB liefert zu jedem Lüftungsturm eine individuelle CFD-Strömungssimulation.
              So wissen Sie <span className="text-foreground">vor dem Einbau</span>, wie sich die Luft tatsächlich verteilt.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* CFD Simulation visual */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative rounded-2xl overflow-hidden border border-[#4caf50]/20 h-full"
            >
              <img
                src="https://lab-anlagenbau.de/wp-content/uploads/2023/03/Buendig.jpg"
                alt="Air Revolution Lüftungskopf"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent" />
              {/* 75% effizienter Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="absolute top-4 right-4 w-24 h-24 md:w-32 md:h-32 drop-shadow-lg"
              >
                <img
                  src={img75Prozenteffizienter}
                  alt="75% effizienter"
                  className="w-full h-full object-contain"
                />
              </motion.div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-center gap-2 mb-2">
                  <BarChart3 className="w-4 h-4 text-[#4caf50]" />
                  <span className="text-sm text-[#4caf50]">CFD-Analyse</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Individuelle Strömungssimulation für jeden einzelnen Lüftungsturm – vor der Fertigung.
                </p>
              </div>
            </motion.div>

            {/* Benefits */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="flex flex-col gap-4"
            >
              {[
                {
                  icon: <CheckCircle2 className="w-5 h-5 text-[#4caf50]" />,
                  title: "Verifizierte Leistungsdaten",
                  desc: "Jeder Turm wird simuliert. Sie erhalten belastbare Werte für Druck, Schall und Volumenstrom.",
                },
                {
                  icon: <CheckCircle2 className="w-5 h-5 text-[#4caf50]" />,
                  title: "Optimierte Geometrie",
                  desc: "Patentierte Lüftungskopf-Konstruktion sorgt für gleichmäßige Anströmung aller Lamellen.",
                },
                {
                  icon: <CheckCircle2 className="w-5 h-5 text-[#4caf50]" />,
                  title: "Reduzierter Energieverbrauch",
                  desc: "Gleichmäßige Verteilung senkt den Druckverlust und damit die benötigte Ventilatorleistung.",
                },
                {
                  icon: <CheckCircle2 className="w-5 h-5 text-[#4caf50]" />,
                  title: "Schallschutz eingehalten",
                  desc: "Berechnete Schallwerte werden in der Praxis tatsächlich erreicht – nicht überschritten.",
                },
                {
                  icon: <CheckCircle2 className="w-5 h-5 text-[#4caf50]" />,
                  title: "Planungssicherheit für Ingenieure",
                  desc: "Dokumentierte Simulation als Nachweis für Bauherren und Genehmigungsbehörden.",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="flex gap-4 p-4 rounded-xl bg-secondary/50 border border-border hover:border-[#4caf50]/20 transition-colors"
                >
                  <div className="flex-shrink-0 mt-0.5">{item.icon}</div>
                  <div>
                    <h4 style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{item.title}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="relative z-10 py-20 md:py-32 bg-[#e30613] text-white">
        <div className="max-w-5xl mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl tracking-tight mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700 }}>
              So einfach geht's
            </h2>
            <p className="text-white/70">
              Von der Anfrage bis zur verifizierten Lösung in drei Schritten.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Anforderungen übermitteln",
                desc: "Sie senden uns Ihre Planungsdaten, Volumenstrom und Schallvorgaben.",
              },
              {
                step: "02",
                title: "CFD-Simulation",
                desc: "Wir simulieren die Strömung in Ihrem spezifischen Turm und optimieren die Geometrie.",
              },
              {
                step: "03",
                title: "Verifizierte Lieferung",
                desc: "Sie erhalten den optimierten Turm mit dokumentierter Simulationsanalyse.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="relative"
              >
                <div className="text-6xl text-white/15 mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700 }}>
                  {item.step}
                </div>
                <h3 className="text-white mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{item.title}</h3>
                <p className="text-sm text-white/70">{item.desc}</p>
                {i < 2 && (
                  <ChevronRight className="hidden md:block absolute top-8 -right-5 w-6 h-6 text-white/30" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / Contact */}
      <section id="kontakt" className="relative z-10 py-20 md:py-32 overflow-hidden">
        {/* Background video */}
        <video
          src="https://lab-anlagenbau.de/wp-content/uploads/2022/11/hintergrundvideo.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/70" />

        <div className="max-w-3xl mx-auto px-4 md:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl md:text-4xl tracking-tight mb-4 text-white" style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700 }}>
              Lassen Sie Ihre Planung
              <br />
              <span className="text-primary">verifizieren.</span>
            </h2>
            <p className="text-white/60 max-w-xl mx-auto mb-10">
              Sie planen einen Lüftungsturm? Wir prüfen Ihre Berechnung kostenlos
              und zeigen Ihnen das Optimierungspotenzial mit einer CFD-Simulation.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <a
                href="mailto:anfragen@lab-anlagenbau.de"
                className="group flex items-center gap-3 px-6 py-4 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-all w-full sm:w-auto justify-center"
              >
                <Mail className="w-5 h-5" />
                <span>anfragen@lab-anlagenbau.de</span>
              </a>
              <a
                href="tel:+49496391600"
                className="group flex items-center gap-3 px-6 py-4 border border-white/20 rounded-xl text-white/70 hover:text-white hover:border-primary/30 transition-all w-full sm:w-auto justify-center"
              >
                <Phone className="w-5 h-5" />
                <span>04963 91600</span>
              </a>
            </div>

            <div className="inline-flex flex-wrap items-center justify-center gap-6 text-xs text-white/60">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                Kostenlose Erstberatung
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                Patentierte Technologie
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                Made in Germany
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-8 border-t border-border bg-background">
        <div className="max-w-5xl mx-auto px-4 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <img src="https://lab-anlagenbau.de/wp-content/uploads/2022/11/logo.png" alt="LAB Logo" className="h-12" />
            <span className="text-xs text-muted-foreground">
              LAB Lüftungs- und Anlagenbau GmbH
            </span>
          </div>
          <div className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} LAB GmbH. Alle Rechte vorbehalten.
          </div>
          <div className="flex items-center gap-4 text-xs">
            {isAdmin && (
              <>
                <button
                  onClick={() => setShowEmail(true)}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  E-Mail Vorlage
                </button>
                <button
                  onClick={() => setShowPopupGraphic(true)}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Popup Grafik
                </button>
                <button
                  onClick={() => setShowTicker(true)}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  WP Ticker
                </button>
                <button
                  onClick={() => setShowButton(true)}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  WP Button
                </button>
                <button
                  onClick={() => setShowA4(true)}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  DIN A4 Flyer
                </button>
              </>
            )}
            <a href="https://lab-anlagenbau.de/impressum/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
              Impressum
            </a>
            <a href="https://lab-anlagenbau.de/datenschutz/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
              Datenschutz
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
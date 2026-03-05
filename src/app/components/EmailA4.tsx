import { useState, useRef } from "react";
import { Copy, Check, ArrowLeft, Eye, Code, Printer } from "lucide-react";

const LANDING_URL = "https://problem.lab-anlagenbau.de";
const LOGO_URL = "https://lab-anlagenbau.de/wp-content/uploads/2022/11/logo.png";
const PRODUCT_IMG = "https://lab-anlagenbau.de/wp-content/uploads/2023/03/Buendig.jpg";

const AR_AU_IMG = "https://lab-anlagenbau.de/wp-content/uploads/2026/03/AR_AU.png";
const KONV_AU_IMG = "https://lab-anlagenbau.de/wp-content/uploads/2026/03/Konv_AU.png";
const AR_FO_IMG = "https://lab-anlagenbau.de/wp-content/uploads/2026/03/AR_FO.png";
const KONV_FO_IMG = "https://lab-anlagenbau.de/wp-content/uploads/2026/03/Konv_FO.png";

/* ------------------------------------------------------------------ */
/*  DIN A4 HTML – 794 × 1123 px (210 × 297 mm @ 96 dpi)              */
/*  Einseitig, druckoptimiert, kein JavaScript                        */
/* ------------------------------------------------------------------ */
function getA4HTML() {
  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <title>LAB – Ihre VDI-Berechnung ist falsch</title>
  <style>
    @page { size: A4 portrait; margin: 0; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { width: 210mm; height: 297mm; font-family: Arial, Helvetica, sans-serif; color: #2d2d2d; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    body { padding: 14mm 16mm 12mm 16mm; display: flex; flex-direction: column; }

    .header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }
    .header img { height: 32px; }
    .header-right { font-size: 8px; color: #a1a1aa; text-align: right; line-height: 1.4; }

    .badge { display: inline-flex; align-items: center; gap: 4px; background: #fef2f2; border: 1px solid #fecaca; border-radius: 999px; padding: 3px 10px; font-size: 9px; color: #e30613; margin-bottom: 6px; }

    h1 { font-size: 28px; font-weight: 700; line-height: 1.15; margin-bottom: 6px; }
    h1 span { color: #e30613; }

    .subtitle { font-size: 11px; color: #71717a; line-height: 1.5; max-width: 420px; margin-bottom: 12px; }
    .subtitle strong { color: #2d2d2d; }

    /* Stats row */
    .stats { display: flex; gap: 0; border: 1px solid #e4e4e7; border-radius: 8px; overflow: hidden; margin-bottom: 12px; background: #fafafa; }
    .stat { flex: 1; text-align: center; padding: 10px 6px; }
    .stat + .stat { border-left: 1px solid #e4e4e7; }
    .stat-val { font-size: 22px; font-weight: 700; color: #e30613; line-height: 1; }
    .stat-lbl { font-size: 8px; color: #71717a; margin-top: 3px; line-height: 1.3; }

    /* Two-column main area */
    .main { display: flex; gap: 12px; flex: 1; min-height: 0; }
    .col-left { width: 52%; display: flex; flex-direction: column; gap: 10px; }
    .col-right { width: 48%; display: flex; flex-direction: column; gap: 10px; }

    /* CFD images grid */
    .cfd-box { border: 1px solid #e4e4e7; border-radius: 8px; overflow: hidden; background: #fafafa; flex: 1; }
    .cfd-title { font-size: 9px; color: #71717a; text-transform: uppercase; letter-spacing: 1px; text-align: center; padding: 8px 8px 2px 8px; }
    .cfd-heading { font-size: 14px; font-weight: 700; text-align: center; padding: 0 8px 6px 8px; }
    .cfd-heading .red { color: #e30613; }
    .cfd-heading .green { color: #4caf50; }
    .cfd-row { display: flex; gap: 4px; padding: 0 8px; }
    .cfd-row-label { font-size: 8px; color: #a1a1aa; text-transform: uppercase; letter-spacing: 0.8px; text-align: center; padding: 6px 8px 2px 8px; }
    .cfd-cell { flex: 1; text-align: center; }
    .cfd-cell img { width: 100%; border-radius: 6px; border: 1px solid #e4e4e7; display: block; }
    .cfd-label { font-size: 8px; margin-top: 3px; text-align: center; }
    .cfd-label.red { color: #e30613; }
    .cfd-label.green { color: #4caf50; }
    .cfd-note { font-size: 8px; color: #71717a; line-height: 1.45; padding: 6px 8px 8px 8px; }
    .cfd-note strong { color: #2d2d2d; }

    /* Solution box */
    .solution-box { background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 8px; padding: 10px 12px; }
    .solution-badge { font-size: 8px; color: #4caf50; text-transform: uppercase; letter-spacing: 1.2px; margin-bottom: 2px; }
    .solution-title { font-size: 13px; font-weight: 700; margin-bottom: 6px; }
    .solution-title span { color: #4caf50; }
    .solution-item { font-size: 9px; color: #2d2d2d; line-height: 1.5; padding: 3px 0; }
    .solution-item .check { color: #4caf50; font-weight: 700; margin-right: 4px; }

    /* Product image */
    .product-img-wrap { border-radius: 8px; overflow: hidden; border: 1px solid #bbf7d0; position: relative; }
    .product-img-wrap img { width: 100%; display: block; height: 200px; object-fit: cover; }
    .product-img-caption { font-size: 7px; color: #a1a1aa; text-align: center; padding: 4px 0; font-style: italic; }

    /* Comparison table */
    .comp-table { border: 1px solid #e4e4e7; border-radius: 8px; overflow: hidden; font-size: 9px; width: 100%; border-collapse: separate; border-spacing: 0; }
    .comp-table th { background: #fafafa; padding: 6px 8px; text-align: left; border-bottom: 1px solid #e4e4e7; font-weight: 600; }
    .comp-table th.red { color: #e30613; text-align: center; }
    .comp-table th.green { color: #4caf50; text-align: center; }
    .comp-table td { padding: 5px 8px; border-bottom: 1px solid #f4f4f5; }
    .comp-table td.center { text-align: center; }
    .comp-table td.red { color: #e30613; text-align: center; }
    .comp-table td.green { color: #4caf50; text-align: center; }
    .comp-table tr:last-child td { border-bottom: none; }

    /* Steps */
    .steps-box { background: #e30613; border-radius: 8px; padding: 10px 12px; color: #fff; }
    .steps-title { font-size: 12px; font-weight: 700; text-align: center; margin-bottom: 2px; }
    .steps-sub { font-size: 8px; color: rgba(255,255,255,0.7); text-align: center; margin-bottom: 8px; }
    .steps-row { display: flex; gap: 8px; }
    .step { flex: 1; text-align: center; }
    .step-num { font-size: 20px; font-weight: 700; color: rgba(255,255,255,0.2); line-height: 1; }
    .step-name { font-size: 9px; font-weight: 700; margin-top: 3px; }
    .step-desc { font-size: 7.5px; color: rgba(255,255,255,0.7); margin-top: 2px; line-height: 1.35; }

    /* Footer */
    .footer { display: flex; align-items: center; justify-content: space-between; padding-top: 8px; border-top: 1px solid #e4e4e7; margin-top: 10px; }
    .footer-left { font-size: 8px; color: #a1a1aa; }
    .footer-contact { font-size: 9px; color: #e30613; font-weight: 600; }
    .footer-url { font-size: 8px; color: #71717a; }

    /* CTA */
    .cta-bar { background: #4caf50; border-radius: 8px; padding: 10px 16px; text-align: center; margin-top: auto; }
    .cta-bar a { color: #fff; font-size: 13px; font-weight: 700; text-decoration: none; }
    .cta-bar .small { font-size: 8px; color: rgba(255,255,255,0.8); margin-top: 2px; }
  </style>
</head>
<body>

  <!-- HEADER -->
  <div class="header">
    <img src="${LOGO_URL}" alt="LAB Logo" />
    <div class="header-right">
      LAB L&uuml;ftungs- und Anlagenbau GmbH<br/>
      Made in Germany &middot; Patentierte Technologie
    </div>
  </div>

  <!-- HERO -->
  <div class="badge">&#9888; Branchenproblem aufgedeckt</div>
  <h1>Ihre Berechnung <span>ist falsch!</span></h1>
  <p class="subtitle">
    Die VDI-Formel f&uuml;r L&uuml;ftungst&uuml;rme ignoriert die reale Baugeometrie &ndash; bei <strong>allen konventionellen Herstellern</strong>.
    Das Ergebnis: <strong>Zu hoher Druck, zu viel L&auml;rm, zu viel Energieverbrauch.</strong>
  </p>

  <!-- STATS -->
  <div class="stats">
    <div class="stat">
      <div class="stat-val">60%</div>
      <div class="stat-lbl">der Lamellen<br/>bleiben inaktiv</div>
    </div>
    <div class="stat">
      <div class="stat-val">3x</div>
      <div class="stat-lbl">h&ouml;herer<br/>Druckverlust</div>
    </div>
    <div class="stat">
      <div class="stat-val">240%</div>
      <div class="stat-lbl">mehr Schall<br/>als berechnet</div>
    </div>
    <div class="stat">
      <div class="stat-val">0</div>
      <div class="stat-lbl">Hersteller, die es<br/>vorher pr&uuml;fen</div>
    </div>
  </div>

  <!-- MAIN TWO COLUMNS -->
  <div class="main">

    <!-- LEFT COLUMN: CFD + Table -->
    <div class="col-left">

      <!-- CFD Comparison -->
      <div class="cfd-box">
        <div class="cfd-title">CFD-Str&ouml;mungssimulation</div>
        <div class="cfd-heading">
          <span class="red">Konventionell</span> vs. <span class="green">Air Revolution</span>
        </div>

        <div class="cfd-row-label">Aufsicht &ndash; Str&ouml;mungsverteilung</div>
        <div class="cfd-row">
          <div class="cfd-cell">
            <img src="${KONV_AU_IMG}" alt="Konventionell Aufsicht" />
            <div class="cfd-label red">&times; Konventionell</div>
          </div>
          <div class="cfd-cell">
            <img src="${AR_AU_IMG}" alt="Air Revolution Aufsicht" />
            <div class="cfd-label green">&check; Air Revolution</div>
          </div>
        </div>

        <div class="cfd-row-label">Frontalansicht &ndash; Lamellenanstr&ouml;mung</div>
        <div class="cfd-row" style="padding-bottom:6px;">
          <div class="cfd-cell">
            <img src="${KONV_FO_IMG}" alt="Konventionell Frontal" />
            <div class="cfd-label red">&times; Konventionell</div>
          </div>
          <div class="cfd-cell">
            <img src="${AR_FO_IMG}" alt="Air Revolution Frontal" />
            <div class="cfd-label green">&check; Air Revolution</div>
          </div>
        </div>

        <div class="cfd-note">
          <strong>Rot =</strong> hohe Geschwindigkeit (Hotspots), <strong>Blau =</strong> stehende Luft.
          Beim konventionellen Turm str&ouml;mt die Luft nur durch ~40&thinsp;% der Lamellen.
        </div>
      </div>

      <!-- Comparison Table -->
      <table class="comp-table">
        <tr>
          <th style="width:40%;">Kriterium</th>
          <th class="red" style="width:30%;">Konventionell</th>
          <th class="green" style="width:30%;">Air Revolution</th>
        </tr>
        <tr>
          <td>Aktive Lamellenfl&auml;che</td>
          <td class="red">~40%</td>
          <td class="green">100%</td>
        </tr>
        <tr>
          <td>Str&ouml;mungsverteilung</td>
          <td class="red">Ungleichm&auml;&szlig;ig</td>
          <td class="green">Gleichm&auml;&szlig;ig</td>
        </tr>
        <tr>
          <td>Schallpegel (Praxis)</td>
          <td class="red">Deutlich &uuml;ber Plan</td>
          <td class="green">Wie berechnet</td>
        </tr>
        <tr>
          <td>Druckverlust</td>
          <td class="red">Bis zu 3x h&ouml;her</td>
          <td class="green">Wie simuliert</td>
        </tr>
        <tr>
          <td>Str&ouml;mungssimulation</td>
          <td class="red">Nicht &uuml;blich</td>
          <td class="green">F&uuml;r jeden Turm</td>
        </tr>
        <tr>
          <td>VDI konform</td>
          <td class="red">Nein</td>
          <td class="green">Ja</td>
        </tr>
      </table>
    </div>

    <!-- RIGHT COLUMN: Solution + Steps + CTA -->
    <div class="col-right">

      <!-- Solution -->
      <div class="solution-box">
        <div class="solution-badge">Patentierte Technologie</div>
        <div class="solution-title">Die L&ouml;sung: <span>Air Revolution</span></div>
        <div class="solution-item"><span class="check">&check;</span><strong>Verifizierte Leistungsdaten</strong> &ndash; Belastbare Werte f&uuml;r Druck, Schall und Volumenstrom</div>
        <div class="solution-item"><span class="check">&check;</span><strong>Optimierte Geometrie</strong> &ndash; Gleichm&auml;&szlig;ige Anstr&ouml;mung aller Lamellen</div>
        <div class="solution-item"><span class="check">&check;</span><strong>Reduzierter Energieverbrauch</strong> &ndash; Weniger Druckverlust, weniger Ventilatorleistung</div>
        <div class="solution-item"><span class="check">&check;</span><strong>Schallschutz eingehalten</strong> &ndash; Berechnete Werte werden in der Praxis erreicht</div>
        <div class="solution-item"><span class="check">&check;</span><strong>Planungssicherheit</strong> &ndash; Dokumentierte Simulation als Nachweis</div>
      </div>

      <!-- Product Image -->
      <div class="product-img-wrap">
        <img src="${PRODUCT_IMG}" alt="Air Revolution L&uuml;ftungskopf" />
      </div>
      <div class="product-img-caption">Air Revolution L&uuml;ftungskopf &ndash; Patentierte Technologie von LAB</div>

      <!-- Steps -->
      <div class="steps-box">
        <div class="steps-title">So einfach geht&rsquo;s</div>
        <div class="steps-sub">Von der Anfrage bis zur verifizierten L&ouml;sung</div>
        <div class="steps-row">
          <div class="step">
            <div class="step-num">01</div>
            <div class="step-name">Anforderungen</div>
            <div class="step-desc">Planungsdaten, Volumenstrom &amp; Schallvorgaben senden</div>
          </div>
          <div class="step">
            <div class="step-num">02</div>
            <div class="step-name">CFD-Simulation</div>
            <div class="step-desc">Str&ouml;mung simulieren &amp; Geometrie optimieren</div>
          </div>
          <div class="step">
            <div class="step-num">03</div>
            <div class="step-name">Lieferung</div>
            <div class="step-desc">Optimierter Turm mit dokumentierter Analyse</div>
          </div>
        </div>
      </div>

      <!-- CTA -->
      <div class="cta-bar">
        <a href="https://www.lab-anlagenbau.de">&rarr; Jetzt mehr erfahren auf lab-anlagenbau.de</a>
        <div class="small">www.lab-anlagenbau.de</div>
      </div>
    </div>

  </div>

  <!-- FOOTER -->
  <div class="footer">
    <div class="footer-left">
      LAB L&uuml;ftungs- und Anlagenbau GmbH &middot; Made in Germany<br/>
      &copy; 2026 &middot; lab-anlagenbau.de/impressum &middot; lab-anlagenbau.de/datenschutz
    </div>
    <div style="text-align:right;">
      <div class="footer-contact">&#9993; anfragen@lab-anlagenbau.de &nbsp;&middot;&nbsp; &#9742; 04963 91600</div>
      <div class="footer-url">Kostenlose Erstberatung &middot; Wir pr&uuml;fen Ihre Berechnung</div>
    </div>
  </div>

</body>
</html>`;
}

export function EmailA4({ onBack }: { onBack: () => void }) {
  const [copied, setCopied] = useState(false);
  const [view, setView] = useState<"preview" | "code">("preview");
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const a4HTML = getA4HTML();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(a4HTML);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = a4HTML;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handlePrint = () => {
    const iframe = iframeRef.current;
    if (iframe?.contentWindow) {
      iframe.contentWindow.print();
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f4f5]" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Toolbar */}
      <div className="sticky top-0 z-50 bg-white border-b border-[#e4e4e7] shadow-sm">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm text-[#71717a] hover:text-[#2d2d2d] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Zur&uuml;ck zur Landingpage
          </button>

          <div className="flex items-center gap-3">
            {/* View Toggle */}
            <div className="flex bg-[#f4f4f5] rounded-lg p-1 border border-[#e4e4e7]">
              <button
                onClick={() => setView("preview")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs transition-colors ${
                  view === "preview"
                    ? "bg-white text-[#2d2d2d] shadow-sm"
                    : "text-[#71717a] hover:text-[#2d2d2d]"
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                Vorschau
              </button>
              <button
                onClick={() => setView("code")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs transition-colors ${
                  view === "code"
                    ? "bg-white text-[#2d2d2d] shadow-sm"
                    : "text-[#71717a] hover:text-[#2d2d2d]"
                }`}
              >
                <Code className="w-3.5 h-3.5" />
                HTML
              </button>
            </div>

            {/* Print Button */}
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm bg-[#2d2d2d] text-white hover:bg-[#1a1a1a] transition-colors"
            >
              <Printer className="w-4 h-4" />
              Drucken / PDF
            </button>

            {/* Copy Button */}
            <button
              onClick={handleCopy}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all ${
                copied
                  ? "bg-[#4caf50] text-white"
                  : "bg-[#e30613] text-white hover:bg-[#c00510]"
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  Kopiert!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  HTML kopieren
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Info Bar */}
      <div className="max-w-5xl mx-auto px-4 py-4">
        <div className="bg-white border border-[#e4e4e7] rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <div className="flex-1">
            <h2 className="text-sm text-[#2d2d2d]" style={{ fontWeight: 600 }}>
              DIN A4 Druckversion &ndash; &bdquo;Ihre VDI-Berechnung ist falsch&ldquo;
            </h2>
            <p className="text-xs text-[#71717a] mt-1">
              210 &times; 297 mm &middot; Einseitig &middot; Druckoptimiert &middot; Per Browser als PDF speicherbar (Strg+P / &#8984;+P)
            </p>
          </div>
          <div className="flex gap-2 text-xs text-[#a1a1aa]">
            <span className="px-2 py-1 bg-[#f4f4f5] rounded">DIN A4</span>
            <span className="px-2 py-1 bg-[#f4f4f5] rounded">Kein JS</span>
            <span className="px-2 py-1 bg-[#f4f4f5] rounded">Print-CSS</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 pb-12">
        {view === "preview" ? (
          <div className="flex justify-center">
            {/* A4 shadow container */}
            <div
              className="bg-white shadow-2xl border border-[#d4d4d8]"
              style={{ width: "794px", height: "1123px", overflow: "hidden" }}
            >
              <iframe
                ref={iframeRef}
                srcDoc={a4HTML}
                title="A4 Preview"
                className="w-full h-full border-0"
                sandbox="allow-same-origin allow-modals"
              />
            </div>
          </div>
        ) : (
          <div className="bg-[#1e1e1e] rounded-xl border border-[#333] overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 bg-[#2d2d2d] border-b border-[#333]">
              <span className="text-xs text-[#a1a1aa]">flyer-a4.html</span>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 text-xs text-[#a1a1aa] hover:text-white transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#4caf50]" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? "Kopiert!" : "Kopieren"}
              </button>
            </div>
            <pre className="p-4 text-xs text-[#d4d4d4] overflow-auto max-h-[70vh] leading-relaxed">
              <code>{a4HTML}</code>
            </pre>
          </div>
        )}
      </div>

      {/* Usage Hints */}
      <div className="max-w-5xl mx-auto px-4 pb-12">
        <div className="bg-white border border-[#e4e4e7] rounded-xl p-6">
          <h3 className="text-sm text-[#2d2d2d] mb-4" style={{ fontWeight: 600 }}>Verwendung</h3>
          <div className="grid sm:grid-cols-3 gap-4 text-xs text-[#71717a]">
            <div className="p-4 bg-[#fafafa] rounded-lg border border-[#e4e4e7]">
              <div className="text-[#e30613] mb-2" style={{ fontWeight: 600 }}>1. Als PDF speichern</div>
              <p>
                Klicken Sie auf &bdquo;Drucken / PDF&ldquo; und w&auml;hlen Sie im Druckdialog &bdquo;Als PDF speichern&ldquo;.
                Seitenformat A4 Hochformat, R&auml;nder &bdquo;Keine&ldquo;.
              </p>
            </div>
            <div className="p-4 bg-[#fafafa] rounded-lg border border-[#e4e4e7]">
              <div className="text-[#e30613] mb-2" style={{ fontWeight: 600 }}>2. HTML kopieren</div>
              <p>
                Den HTML-Code kopieren und als eigenst&auml;ndige HTML-Datei speichern &ndash;
                im Browser &ouml;ffnen und direkt drucken.
              </p>
            </div>
            <div className="p-4 bg-[#fafafa] rounded-lg border border-[#e4e4e7]">
              <div className="text-[#e30613] mb-2" style={{ fontWeight: 600 }}>3. Verteilen</div>
              <p>
                Das PDF per E-Mail anh&auml;ngen, auf Messen auslegen oder als Beilage zu Angeboten nutzen.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
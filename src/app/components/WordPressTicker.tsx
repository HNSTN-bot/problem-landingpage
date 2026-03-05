import { useState } from "react";
import { Copy, Check, ArrowLeft, Eye, Code } from "lucide-react";

const LANDING_URL = "https://problem.lab-anlagenbau.de";

function getTickerHTML() {
  return `<!-- LAB Ticker Bar – unter den WordPress-Header einfügen -->
<style>
  .lab-ticker-wrap {
    width: 100%;
    background: linear-gradient(90deg, #c00510 0%, #e30613 50%, #c00510 100%);
    overflow: hidden;
    position: relative;
    z-index: 999;
    border-bottom: 2px solid #a00410;
    padding: 0;
    font-family: 'Montserrat', Arial, Helvetica, sans-serif;
  }
  .lab-ticker-track {
    display: flex;
    width: max-content;
    animation: lab-ticker-scroll 28s linear infinite;
  }
  .lab-ticker-track:hover {
    animation-play-state: paused;
  }
  .lab-ticker-item {
    display: flex;
    align-items: center;
    white-space: nowrap;
    padding: 10px 0;
    flex-shrink: 0;
  }
  .lab-ticker-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: rgba(255, 255, 255, 0.2);
    border: 1px solid rgba(255, 255, 255, 0.35);
    color: #ffffff;
    font-size: 12px;
    font-weight: 700;
    padding: 4px 12px;
    border-radius: 999px;
    margin: 0 18px;
    text-transform: uppercase;
    letter-spacing: 1px;
  }
  .lab-ticker-text {
    color: #ffffff;
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.3px;
  }
  .lab-ticker-text strong {
    color: #ffffff;
    font-weight: 700;
    text-decoration: underline;
    text-underline-offset: 2px;
  }
  .lab-ticker-text a {
    color: #ffffff;
    text-decoration: none;
    font-weight: 600;
    background: rgba(255,255,255,0.2);
    padding: 2px 8px;
    border-radius: 4px;
    transition: background 0.2s;
  }
  .lab-ticker-text a:hover {
    background: rgba(255,255,255,0.3);
    text-decoration: none;
  }
  .lab-ticker-dot {
    width: 4px;
    height: 4px;
    background: rgba(255, 255, 255, 0.5);
    border-radius: 50%;
    margin: 0 24px;
    flex-shrink: 0;
    opacity: 0.5;
  }
  @keyframes lab-ticker-scroll {
    0% { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }
  @media (max-width: 768px) {
    .lab-ticker-item { padding: 8px 0; }
    .lab-ticker-badge { font-size: 10px; padding: 3px 10px; margin: 0 12px; }
    .lab-ticker-text { font-size: 12px; }
    .lab-ticker-dot { margin: 0 16px; }
  }
</style>

<div class="lab-ticker-wrap" role="marquee" aria-label="Aktuelle Meldungen">
  <div class="lab-ticker-track">
    <!-- Block 1 -->
    <div class="lab-ticker-item">
      <span class="lab-ticker-badge">⚠ Branchenproblem aufgedeckt</span>
      <span class="lab-ticker-text"><strong>Ihre VDI-Berechnung ist falsch!</strong> &mdash; 60% der Lamellen arbeiten nicht.</span>
      <span class="lab-ticker-dot"></span>
      <span class="lab-ticker-text">Die VDI-Formel ignoriert die reale Baugeometrie konventioneller Lüftungstürme – bei allen Herstellern.</span>
      <span class="lab-ticker-dot"></span>
      <span class="lab-ticker-text">Ergebnis: <strong>3x höherer Druckverlust</strong> &amp; <strong>240% mehr Schall</strong> als berechnet.</span>
      <span class="lab-ticker-dot"></span>
      <span class="lab-ticker-text"><a href="${LANDING_URL}" target="_blank">Jetzt Strömungssimulation ansehen →</a></span>
      <span class="lab-ticker-dot"></span>
    </div>
    <!-- Block 2 (identische Kopie für nahtlosen Loop) -->
    <div class="lab-ticker-item">
      <span class="lab-ticker-badge">⚠ Branchenproblem aufgedeckt</span>
      <span class="lab-ticker-text"><strong>Ihre VDI-Berechnung ist falsch!</strong> &mdash; 60% der Lamellen arbeiten nicht.</span>
      <span class="lab-ticker-dot"></span>
      <span class="lab-ticker-text">Die VDI-Formel ignoriert die reale Baugeometrie konventioneller Lüftungstürme – bei allen Herstellern.</span>
      <span class="lab-ticker-dot"></span>
      <span class="lab-ticker-text">Ergebnis: <strong>3x höherer Druckverlust</strong> &amp; <strong>240% mehr Schall</strong> als berechnet.</span>
      <span class="lab-ticker-dot"></span>
      <span class="lab-ticker-text"><a href="${LANDING_URL}" target="_blank">Jetzt Strömungssimulation ansehen →</a></span>
      <span class="lab-ticker-dot"></span>
    </div>
  </div>
</div>`;
}

export function WordPressTicker({ onBack }: { onBack: () => void }) {
  const [copied, setCopied] = useState(false);
  const [view, setView] = useState<"preview" | "code">("preview");
  const tickerHTML = getTickerHTML();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(tickerHTML);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = tickerHTML;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div
      className="min-h-screen bg-[#f4f4f5]"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Toolbar */}
      <div className="sticky top-0 z-50 bg-white border-b border-[#e4e4e7] shadow-sm">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm text-[#71717a] hover:text-[#2d2d2d] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Zurück zur Landingpage
          </button>

          <div className="flex items-center gap-3">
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
            <h2
              className="text-sm text-[#2d2d2d]"
              style={{ fontWeight: 600 }}
            >
              WordPress Ticker-Leiste &ndash; Laufschrift unter dem Header
            </h2>
            <p className="text-xs text-[#71717a] mt-1">
              Rein CSS-animiert &middot; Kein JavaScript nötig &middot;
              Responsive &middot; Pausiert bei Hover &middot; Nahtloser Loop
            </p>
          </div>
          <div className="flex gap-2 text-xs text-[#a1a1aa]">
            <span className="px-2 py-1 bg-[#f4f4f5] rounded">~2 KB</span>
            <span className="px-2 py-1 bg-[#f4f4f5] rounded">Kein JS</span>
            <span className="px-2 py-1 bg-[#f4f4f5] rounded">Copy &amp; Paste</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 pb-8">
        {view === "preview" ? (
          <div className="space-y-6">
            {/* Live Preview */}
            <div className="rounded-xl overflow-hidden border border-[#e4e4e7] shadow-lg">
              {/* Fake browser chrome */}
              <div className="bg-[#f0f0f0] border-b border-[#ddd] px-4 py-2.5 flex items-center gap-3">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                  <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                  <div className="w-3 h-3 rounded-full bg-[#28c840]" />
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="bg-white rounded-md px-4 py-1 text-xs text-[#999] border border-[#ddd] max-w-[320px] w-full text-center truncate">
                    lab-anlagenbau.de
                  </div>
                </div>
              </div>

              {/* Fake WP Header */}
              <div className="bg-white px-6 py-4 flex items-center justify-between border-b border-[#e4e4e7]">
                <div className="flex items-center gap-3">
                  <img
                    src="https://lab-anlagenbau.de/wp-content/uploads/2022/11/logo.png"
                    alt="LAB Logo"
                    className="h-10"
                  />
                  <span
                    className="text-sm text-[#2d2d2d] hidden sm:inline"
                    style={{ fontWeight: 600 }}
                  >
                    LAB Lüftungs- &amp; Anlagenbau GmbH
                  </span>
                </div>
                <div className="flex gap-4 text-xs text-[#71717a]">
                  <span className="hidden md:inline">Startseite</span>
                  <span className="hidden md:inline">Produkte</span>
                  <span className="hidden md:inline">Über uns</span>
                  <span className="hidden md:inline">Kontakt</span>
                </div>
              </div>

              {/* THE TICKER - live rendered */}
              <div
                dangerouslySetInnerHTML={{ __html: tickerHTML }}
              />

              {/* Fake page content below */}
              <div className="bg-white p-8">
                <div className="max-w-lg mx-auto space-y-4">
                  <div className="h-6 bg-[#f4f4f5] rounded w-3/4" />
                  <div className="h-4 bg-[#f4f4f5] rounded w-full" />
                  <div className="h-4 bg-[#f4f4f5] rounded w-5/6" />
                  <div className="h-4 bg-[#f4f4f5] rounded w-2/3" />
                  <div className="h-32 bg-[#fafafa] rounded-lg border border-[#e4e4e7] mt-6" />
                </div>
              </div>
            </div>

            {/* Position hint */}
            <div className="flex items-start gap-3 p-4 bg-amber-50 border border-amber-200 rounded-xl">
              <span className="text-amber-600 text-lg mt-0.5">💡</span>
              <div className="text-xs text-amber-900 space-y-1">
                <p style={{ fontWeight: 600 }}>
                  Einbau-Position in WordPress:
                </p>
                <p>
                  Den HTML-Code direkt <strong>unter</strong> dem schließenden Header-Tag einfügen.
                  Am einfachsten per <strong>Custom HTML Widget</strong>,{" "}
                  <strong>Theme-Customizer → Additional HTML</strong>, oder im{" "}
                  <strong>header.php</strong> Template direkt nach{" "}
                  <code className="bg-amber-100 px-1 py-0.5 rounded text-[11px]">
                    &lt;/header&gt;
                  </code>.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-[#1e1e1e] rounded-xl border border-[#333] overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 bg-[#2d2d2d] border-b border-[#333]">
              <span className="text-xs text-[#a1a1aa]">
                lab-ticker-bar.html
              </span>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 text-xs text-[#a1a1aa] hover:text-white transition-colors"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-[#4caf50]" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                {copied ? "Kopiert!" : "Kopieren"}
              </button>
            </div>
            <pre className="p-4 text-xs text-[#d4d4d4] overflow-auto max-h-[70vh] leading-relaxed">
              <code>{tickerHTML}</code>
            </pre>
          </div>
        )}
      </div>

      {/* Usage Hints */}
      <div className="max-w-5xl mx-auto px-4 pb-12">
        <div className="bg-white border border-[#e4e4e7] rounded-xl p-6">
          <h3
            className="text-sm text-[#2d2d2d] mb-4"
            style={{ fontWeight: 600 }}
          >
            Einbau in WordPress
          </h3>
          <div className="grid sm:grid-cols-3 gap-4 text-xs text-[#71717a]">
            <div className="p-4 bg-[#fafafa] rounded-lg border border-[#e4e4e7]">
              <div
                className="text-[#e30613] mb-2"
                style={{ fontWeight: 600 }}
              >
                Option 1: Theme-Editor
              </div>
              <p>
                Design → Theme-Datei-Editor → <code>header.php</code> →
                Code direkt nach{" "}
                <code>&lt;/header&gt;</code> einfügen.
              </p>
            </div>
            <div className="p-4 bg-[#fafafa] rounded-lg border border-[#e4e4e7]">
              <div
                className="text-[#e30613] mb-2"
                style={{ fontWeight: 600 }}
              >
                Option 2: Plugin
              </div>
              <p>
                Mit „Insert Headers and Footers" (WPCode) oder „Custom CSS &amp; JS" den Code als Snippet
                im Header-Bereich einbinden.
              </p>
            </div>
            <div className="p-4 bg-[#fafafa] rounded-lg border border-[#e4e4e7]">
              <div
                className="text-[#e30613] mb-2"
                style={{ fontWeight: 600 }}
              >
                Option 3: Elementor / Gutenberg
              </div>
              <p>
                Custom HTML Block direkt unter dem Header-Abschnitt
                platzieren. Volle Breite einstellen.
              </p>
            </div>
          </div>

          <div className="mt-4 p-4 bg-[#f0fdf4] rounded-lg border border-[#bbf7d0]">
            <p className="text-xs text-[#2d2d2d]">
              <strong>Anpassungen:</strong> Geschwindigkeit ändern über{" "}
              <code className="bg-[#dcfce7] px-1 py-0.5 rounded">
                animation: lab-ticker-scroll 28s
              </code>{" "}
              (kleiner = schneller). Texte und Farben direkt im HTML editieren.
              Der Ticker pausiert automatisch bei Hover.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
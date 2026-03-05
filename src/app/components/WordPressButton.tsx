import { useState } from "react";
import { Copy, Check, ArrowLeft, Eye, Code } from "lucide-react";

const LANDING_URL = "https://problem.lab-anlagenbau.de";

function getButtonHTML() {
  return `<!-- LAB Blob CTA-Button – oben rechts, pulsierend -->
<div style="position:relative;display:inline-block;width:220px;height:220px;cursor:pointer;font-family:'Montserrat',Arial,Helvetica,sans-serif;">
  <style>
    @keyframes labM1{0%,100%{border-radius:42% 58% 62% 38%/45% 55% 45% 55%}25%{border-radius:55% 45% 38% 62%/58% 42% 55% 45%}50%{border-radius:38% 62% 55% 45%/42% 58% 38% 62%}75%{border-radius:62% 38% 45% 55%/55% 45% 62% 38%}}
    @keyframes labM2{0%,100%{border-radius:58% 42% 45% 55%/62% 38% 55% 45%}25%{border-radius:45% 55% 62% 38%/38% 62% 42% 58%}50%{border-radius:55% 45% 38% 62%/45% 55% 58% 42%}75%{border-radius:38% 62% 58% 42%/55% 45% 38% 62%}}
    @keyframes labM3{0%,100%{border-radius:45% 55% 58% 42%/38% 62% 45% 55%}33%{border-radius:62% 38% 42% 58%/55% 45% 62% 38%}66%{border-radius:38% 62% 55% 45%/62% 38% 42% 58%}}
    @keyframes labRing{0%,100%{transform:scale(1);opacity:0.5}50%{transform:scale(1.15);opacity:0}}
    @keyframes labPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
  </style>
  <!-- Pulse Ring -->
  <div style="position:absolute;top:-8px;left:-8px;right:-8px;bottom:-8px;border-radius:50%;border:2.5px solid rgba(255,0,0,0.5);animation:labRing 2s ease-in-out infinite;"></div>
  <!-- Blob Layer 1 -->
  <div style="position:absolute;top:0;left:0;right:0;bottom:0;border-radius:42% 58% 62% 38%/45% 55% 45% 55%;background:#ff0a0a;opacity:0.6;animation:labM1 8s ease-in-out infinite;"></div>
  <!-- Blob Layer 2 -->
  <div style="position:absolute;top:8px;left:8px;right:8px;bottom:8px;border-radius:58% 42% 45% 55%/62% 38% 55% 45%;background:#e30613;opacity:0.75;animation:labM2 7s ease-in-out infinite;"></div>
  <!-- Blob Layer 3 -->
  <div style="position:absolute;top:16px;left:16px;right:16px;bottom:16px;border-radius:45% 55% 58% 42%/38% 62% 45% 55%;background:linear-gradient(135deg,#e30613 0%,#b50000 100%);opacity:0.95;animation:labM3 6s ease-in-out infinite;"></div>
  <!-- Text Content -->
  <a href="${LANDING_URL}" target="_blank" rel="noopener" style="position:absolute;top:0;left:0;right:0;bottom:0;display:flex;flex-direction:column;align-items:center;justify-content:center;z-index:2;text-decoration:none;color:#fff;gap:4px;animation:labPulse 3s ease-in-out infinite;">
    <span style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:1.5px;opacity:0.8;line-height:1;margin:0;padding:0;">&#9888; Aufgedeckt</span>
    <span style="font-size:18px;font-weight:800;line-height:1.15;text-align:center;max-width:150px;text-shadow:0 1px 4px rgba(0,0,0,0.3);margin:0;padding:0;color:#fff;">Problem ansehen</span>
    <span style="display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;background:rgba(255,255,255,0.2);border-radius:50%;font-size:16px;margin-top:6px;">&#8594;</span>
  </a>
</div>`;
}

export function WordPressButton({ onBack }: { onBack: () => void }) {
  const [copied, setCopied] = useState(false);
  const [view, setView] = useState<"preview" | "code">("preview");
  const buttonHTML = getButtonHTML();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buttonHTML);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = buttonHTML;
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
            Zur&uuml;ck zur Landingpage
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
              WordPress Blob CTA-Button &ndash; Inline-Element
            </h2>
            <p className="text-xs text-[#71717a] mt-1">
              Rein CSS-animiert &middot; Kein JavaScript n&ouml;tig &middot;
              Responsive &middot; Organische Blob-Animation &middot; 3 morphende
              Ebenen &middot; Pulsierender Ring
            </p>
          </div>
          <div className="flex gap-2 text-xs text-[#a1a1aa]">
            <span className="px-2 py-1 bg-[#f4f4f5] rounded">~1 KB</span>
            <span className="px-2 py-1 bg-[#f4f4f5] rounded">Kein JS</span>
            <span className="px-2 py-1 bg-[#f4f4f5] rounded">
              Copy &amp; Paste
            </span>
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
                    LAB L&uuml;ftungs- &amp; Anlagenbau GmbH
                  </span>
                </div>
                <div className="flex gap-4 text-xs text-[#71717a]">
                  <span className="hidden md:inline">Startseite</span>
                  <span className="hidden md:inline">Produkte</span>
                  <span className="hidden md:inline">&Uuml;ber uns</span>
                  <span className="hidden md:inline">Kontakt</span>
                </div>
              </div>

              {/* Fake page content with button */}
              <div className="bg-white relative" style={{ minHeight: 420 }}>
                <div className="p-8">
                  <div className="max-w-lg mx-auto space-y-4">
                    <div className="h-8 bg-[#f4f4f5] rounded w-2/3" />
                    <div className="h-4 bg-[#f4f4f5] rounded w-full" />
                    <div className="h-4 bg-[#f4f4f5] rounded w-5/6" />
                    <div className="flex justify-center py-6">
                      <div
                        dangerouslySetInnerHTML={{
                          __html: buttonHTML,
                        }}
                      />
                    </div>
                    <div className="h-4 bg-[#f4f4f5] rounded w-full" />
                    <div className="h-4 bg-[#f4f4f5] rounded w-4/5" />
                    <div className="h-4 bg-[#f4f4f5] rounded w-2/3" />
                  </div>
                </div>
              </div>
            </div>

            {/* Position hint */}
            <div className="flex items-start gap-3 p-4 bg-amber-50 border border-amber-200 rounded-xl">
              <span className="text-amber-600 text-lg mt-0.5">
                &#128161;
              </span>
              <div className="text-xs text-amber-900 space-y-1">
                <p style={{ fontWeight: 600 }}>
                  Einbau-Position in WordPress:
                </p>
                <p>
                  Den HTML-Code in ein Elementor{" "}
                  <strong>HTML-Widget</strong> einf&uuml;gen.
                  Der Button wird als Inline-Element im Seitenfluss
                  dargestellt &ndash; kein <code className="bg-amber-100 px-1 py-0.5 rounded text-[11px]">position: fixed</code>,
                  funktioniert in jedem Widget-Container.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-[#1e1e1e] rounded-xl border border-[#333] overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 bg-[#2d2d2d] border-b border-[#333]">
              <span className="text-xs text-[#a1a1aa]">
                lab-cta-button.html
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
              <code>{buttonHTML}</code>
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
                Option 1: Footer-Bereich
              </div>
              <p>
                WPCode Plugin &rarr; neues Snippet &rarr; Typ
                &bdquo;HTML&ldquo; &rarr; Position auf &bdquo;Site
                Wide Footer&ldquo; setzen.
              </p>
            </div>
            <div className="p-4 bg-[#fafafa] rounded-lg border border-[#e4e4e7]">
              <div
                className="text-[#e30613] mb-2"
                style={{ fontWeight: 600 }}
              >
                Option 2: Theme-Editor
              </div>
              <p>
                Design &rarr; Theme-Datei-Editor &rarr;{" "}
                <code>footer.php</code> &rarr; Code direkt vor{" "}
                <code>&lt;/body&gt;</code> einf&uuml;gen.
              </p>
            </div>
            <div className="p-4 bg-[#fafafa] rounded-lg border border-[#e4e4e7]">
              <div
                className="text-[#e30613] mb-2"
                style={{ fontWeight: 600 }}
              >
                Option 3: Customizer
              </div>
              <p>
                Einige Themes bieten unter Design &rarr; Customizer
                &rarr; &bdquo;Additional CSS/JS&ldquo; die M&ouml;glichkeit,
                HTML-Snippets im Footer einzubinden.
              </p>
            </div>
          </div>

          <div className="mt-4 p-4 bg-[#f0fdf4] rounded-lg border border-[#bbf7d0]">
            <p className="text-xs text-[#2d2d2d]">
              <strong>Anpassungen:</strong> Pulsgeschwindigkeit &auml;ndern
              &uuml;ber{" "}
              <code className="bg-[#dcfce7] px-1 py-0.5 rounded">
                animation: lab-btn-pulse 2s
              </code>{" "}
              (kleiner = schneller). Position &auml;ndern &uuml;ber{" "}
              <code className="bg-[#dcfce7] px-1 py-0.5 rounded">
                bottom
              </code>{" "}
              und{" "}
              <code className="bg-[#dcfce7] px-1 py-0.5 rounded">
                right
              </code>{" "}
              Werte. Badge-Text und Button-Text direkt im HTML editieren.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
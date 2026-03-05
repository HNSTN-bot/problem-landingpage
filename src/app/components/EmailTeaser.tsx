import { useState, useRef } from "react";
import { Copy, Check, ArrowLeft, Eye, Code } from "lucide-react";

const LANDING_URL = "https://problem.lab-anlagenbau.de";
const LOGO_URL = "https://lab-anlagenbau.de/wp-content/uploads/2022/11/logo.png";
const PRODUCT_IMG = "https://lab-anlagenbau.de/wp-content/uploads/2023/03/Buendig.jpg";

const AR_AU_IMG = "https://lab-anlagenbau.de/wp-content/uploads/2026/03/AR_AU.png";
const KONV_AU_IMG = "https://lab-anlagenbau.de/wp-content/uploads/2026/03/Konv_AU.png";
const AR_FO_IMG = "https://lab-anlagenbau.de/wp-content/uploads/2026/03/AR_FO.png";
const KONV_FO_IMG = "https://lab-anlagenbau.de/wp-content/uploads/2026/03/Konv_FO.png";

function getEmailHTML() {
  return `<!DOCTYPE html>
<html lang="de" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>Ihre VDI-Berechnung hat einen Fehler</title>
  <!--[if mso]>
  <noscript>
    <xml>
      <o:OfficeDocumentSettings>
        <o:PixelsPerInch>96</o:PixelsPerInch>
      </o:OfficeDocumentSettings>
    </xml>
  </noscript>
  <![endif]-->
  <style>
    body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
    table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
    img { -ms-interpolation-mode: bicubic; border: 0; height: auto; line-height: 100%; outline: none; text-decoration: none; }
    body { margin: 0; padding: 0; width: 100% !important; height: 100% !important; background-color: #f4f4f5; }
    a { color: #e30613; }
    @media only screen and (max-width: 620px) {
      .email-container { width: 100% !important; }
      .fluid { max-width: 100% !important; height: auto !important; }
      .stack-column { display: block !important; width: 100% !important; }
      .center-on-narrow { text-align: center !important; display: block !important; margin-left: auto !important; margin-right: auto !important; float: none !important; }
      .padding-mobile { padding-left: 20px !important; padding-right: 20px !important; }
    }
  </style>
</head>
<body style="margin:0; padding:0; background-color:#f4f4f5; font-family: Arial, Helvetica, sans-serif;">

  <!-- Pre-header text (hidden) -->
  <div style="display:none; font-size:1px; color:#f4f4f5; line-height:1px; max-height:0px; max-width:0px; opacity:0; overflow:hidden;">
    60% der Lamellen arbeiten nicht &ndash; und niemand pr&uuml;ft es nach. Jetzt das ganze Problem verstehen.
  </div>

  <!-- Outer wrapper -->
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color:#f4f4f5;">
    <tr>
      <td align="center" style="padding: 20px 0;">

        <!-- Email Container -->
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" class="email-container" style="max-width:600px; background-color:#ffffff; border-radius:12px; overflow:hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.08);">

          <!-- HEADER -->
          <tr>
            <td style="padding: 8px 40px; background-color:#ffffff; border-bottom: 1px solid #e4e4e7;" class="padding-mobile">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                  <td>
                    <a href="https://www.lab-anlagenbau.de" target="_blank">
                      <img src="${LOGO_URL}" alt="LAB Logo" width="72" style="display:block; height:auto; max-width:72px;" />
                    </a>
                  </td>
                  <td align="right" valign="middle" style="font-size:9px; color:#a1a1aa;">
                    L&uuml;ftungs- &amp; Anlagenbau GmbH
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- HERO -->
          <tr>
            <td style="padding: 36px 40px 24px 40px; text-align:center;" class="padding-mobile">
              <!-- Badge -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" align="center">
                <tr>
                  <td style="background-color:#fef2f2; border:1px solid #fecaca; border-radius:999px; padding:6px 16px; font-size:12px; color:#e30613;">
                    &#9888; Branchenproblem aufgedeckt
                  </td>
                </tr>
              </table>

              <h1 style="font-family: Arial, Helvetica, sans-serif; font-size:32px; line-height:1.2; color:#2d2d2d; margin:24px 0 0 0; font-weight:700;">
                Ihre Berechnung<br/>
                <span style="color:#e30613;">ist falsch!</span>
              </h1>

              <p style="font-size:16px; line-height:1.6; color:#71717a; margin:16px auto 0 auto; max-width:460px;">
                Die VDI-Formel f&uuml;r L&uuml;ftungst&uuml;rme ignoriert die reale Baugeometrie. Das Ergebnis: <span style="color:#2d2d2d; font-weight:600;">Zu hoher Druck, zu viel L&auml;rm, zu viel Energieverbrauch.</span>
              </p>
            </td>
          </tr>

          <!-- STATS -->
          <tr>
            <td style="padding: 0 40px 24px 40px;" class="padding-mobile">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color:#fafafa; border-radius:12px; border:1px solid #e4e4e7;">
                <tr>
                  <td width="33%" style="text-align:center; padding:24px 8px; border-right:1px solid #e4e4e7;">
                    <div style="font-size:28px; font-weight:700; color:#e30613; line-height:1;">60%</div>
                    <div style="font-size:11px; color:#71717a; margin-top:6px; line-height:1.3;">der Lamellen<br/>bleiben inaktiv</div>
                  </td>
                  <td width="34%" style="text-align:center; padding:24px 8px; border-right:1px solid #e4e4e7;">
                    <div style="font-size:28px; font-weight:700; color:#e30613; line-height:1;">3x</div>
                    <div style="font-size:11px; color:#71717a; margin-top:6px; line-height:1.3;">h&ouml;herer<br/>Druckverlust</div>
                  </td>
                  <td width="33%" style="text-align:center; padding:24px 8px;">
                    <div style="font-size:28px; font-weight:700; color:#e30613; line-height:1;">240%</div>
                    <div style="font-size:11px; color:#71717a; margin-top:6px; line-height:1.3;">mehr Schall<br/>als berechnet</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- PATENTIERTE LÖSUNG (nach Stats) -->
          <tr>
            <td style="padding: 0 40px 24px 40px;" class="padding-mobile">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color:#f0fdf4; border-radius:12px; border:1px solid #bbf7d0;">
                <tr>
                  <td style="padding:24px 24px 8px 24px; text-align:center;">
                    <p style="font-size:11px; color:#4caf50; margin:0 0 4px 0; text-transform:uppercase; letter-spacing:1.5px;">Patentierte Technologie</p>
                    <h2 style="font-family: Arial, Helvetica, sans-serif; font-size:20px; line-height:1.3; color:#2d2d2d; margin:0; font-weight:700;">
                      Die L&ouml;sung: <span style="color:#4caf50;">Air Revolution</span>
                    </h2>
                  </td>
                </tr>
                <tr>
                  <td style="padding:16px 24px 24px 24px;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td style="padding:8px 0; font-size:13px; color:#2d2d2d; line-height:1.5;">
                          <span style="color:#4caf50; font-weight:700;">&#10003;</span>&nbsp;&nbsp;<strong>Verifizierte Leistungsdaten</strong> &ndash; Belastbare Werte f&uuml;r Druck, Schall und Volumenstrom
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:8px 0; font-size:13px; color:#2d2d2d; line-height:1.5;">
                          <span style="color:#4caf50; font-weight:700;">&#10003;</span>&nbsp;&nbsp;<strong>Optimierte Geometrie</strong> &ndash; Gleichm&auml;&szlig;ige Anstr&ouml;mung aller Lamellen
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:8px 0; font-size:13px; color:#2d2d2d; line-height:1.5;">
                          <span style="color:#4caf50; font-weight:700;">&#10003;</span>&nbsp;&nbsp;<strong>Reduzierter Energieverbrauch</strong> &ndash; Weniger Druckverlust, weniger Ventilatorleistung
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:8px 0; font-size:13px; color:#2d2d2d; line-height:1.5;">
                          <span style="color:#4caf50; font-weight:700;">&#10003;</span>&nbsp;&nbsp;<strong>Schallschutz eingehalten</strong> &ndash; Berechnete Werte werden in der Praxis erreicht
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:8px 0; font-size:13px; color:#2d2d2d; line-height:1.5;">
                          <span style="color:#4caf50; font-weight:700;">&#10003;</span>&nbsp;&nbsp;<strong>Planungssicherheit</strong> &ndash; Dokumentierte Simulation als Nachweis
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- IMAGE (Air Revolution Kopf nach Lösung) -->
          <tr>
            <td style="padding: 0 40px 8px 40px;" class="padding-mobile">
              <a href="${LANDING_URL}#loesung" target="_blank" style="text-decoration:none;">
                <img src="${PRODUCT_IMG}" alt="Air Revolution L&uuml;ftungskopf" width="520" style="display:block; width:100%; max-width:520px; height:auto; border-radius:12px; border:1px solid #bbf7d0;" class="fluid" />
              </a>
            </td>
          </tr>
          <tr>
            <td style="padding: 0 40px 32px 40px; text-align:center;" class="padding-mobile">
              <p style="font-size:12px; color:#a1a1aa; margin:8px 0 0 0; font-style:italic;">
                Air Revolution L&uuml;ftungskopf &ndash; Patentierte Technologie von LAB
              </p>
            </td>
          </tr>

          <!-- BULLET POINTS -->
          <tr>
            <td style="padding: 0 40px 32px 40px;" class="padding-mobile">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                  <td style="padding:12px 0; border-bottom:1px solid #f4f4f5;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                      <tr>
                        <td valign="top" width="24" style="color:#e30613; font-size:16px; font-weight:700; line-height:1.5;">&times;</td>
                        <td style="padding-left:8px; font-size:14px; color:#2d2d2d; line-height:1.5;">
                          <strong>Konventionelle T&uuml;rme (alle Hersteller):</strong> <span style="color:#71717a;">Ungleichm&auml;&szlig;ige Str&ouml;mung, nur ~40% der Lamellen aktiv</span>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 0; border-bottom:1px solid #f4f4f5;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                      <tr>
                        <td valign="top" width="24" style="color:#4caf50; font-size:16px; font-weight:700; line-height:1.5;">&#10003;</td>
                        <td style="padding-left:8px; font-size:14px; color:#2d2d2d; line-height:1.5;">
                          <strong>Air Revolution:</strong> <span style="color:#71717a;">100% gleichm&auml;&szlig;ige Anstr&ouml;mung, CFD-verifiziert</span>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 0;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                      <tr>
                        <td valign="top" width="24" style="color:#4caf50; font-size:16px; font-weight:700; line-height:1.5;">&#10003;</td>
                        <td style="padding-left:8px; font-size:14px; color:#2d2d2d; line-height:1.5;">
                          <strong>Individuelle Simulation:</strong> <span style="color:#71717a;">F&uuml;r jeden Turm, vor der Fertigung</span>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- CFD STRÖMUNGSSIMULATION VERGLEICH -->
          <tr>
            <td style="padding: 0 40px 12px 40px;" class="padding-mobile">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color:#fafafa; border-radius:12px; overflow:hidden; border:1px solid #e4e4e7;">
                <!-- Section Header -->
                <tr>
                  <td colspan="2" style="padding:24px 24px 8px 24px; text-align:center;">
                    <p style="font-size:11px; color:#71717a; margin:0 0 4px 0; text-transform:uppercase; letter-spacing:1.5px;">CFD-Str&ouml;mungssimulation</p>
                    <h2 style="font-family: Arial, Helvetica, sans-serif; font-size:20px; line-height:1.3; color:#2d2d2d; margin:0; font-weight:700;">
                      Der Beweis: <span style="color:#e30613;">Konventionell</span> vs. <span style="color:#4caf50;">Air Revolution</span>
                    </h2>
                  </td>
                </tr>
                <!-- Aufsicht Label -->
                <tr>
                  <td colspan="2" style="padding:16px 24px 4px 24px;">
                    <p style="font-size:11px; color:#a1a1aa; margin:0; text-transform:uppercase; letter-spacing:1px; text-align:center;">Aufsicht &ndash; Str&ouml;mungsverteilung</p>
                  </td>
                </tr>
                <!-- Aufsicht Images -->
                <tr>
                  <td width="50%" style="padding:8px 4px 8px 24px;">
                    <img src="${KONV_AU_IMG}" alt="Konventionell Aufsicht" width="248" style="display:block; width:100%; max-width:248px; height:auto; border-radius:8px; border:1px solid #e4e4e7;" class="fluid" />
                    <p style="font-size:10px; color:#e30613; margin:6px 0 0 0; text-align:center;">&#10007; Konventionell</p>
                  </td>
                  <td width="50%" style="padding:8px 24px 8px 4px;">
                    <img src="${AR_AU_IMG}" alt="Air Revolution Aufsicht" width="248" style="display:block; width:100%; max-width:248px; height:auto; border-radius:8px; border:1px solid #e4e4e7;" class="fluid" />
                    <p style="font-size:10px; color:#4caf50; margin:6px 0 0 0; text-align:center;">&#10003; Air Revolution</p>
                  </td>
                </tr>
                <!-- Frontal Label -->
                <tr>
                  <td colspan="2" style="padding:12px 24px 4px 24px;">
                    <p style="font-size:11px; color:#a1a1aa; margin:0; text-transform:uppercase; letter-spacing:1px; text-align:center;">Frontalansicht &ndash; Lamellenanstr&ouml;mung</p>
                  </td>
                </tr>
                <!-- Frontal Images -->
                <tr>
                  <td width="50%" style="padding:8px 4px 24px 24px;">
                    <img src="${KONV_FO_IMG}" alt="Konventionell Frontal" width="248" style="display:block; width:100%; max-width:248px; height:auto; border-radius:8px; border:1px solid #e4e4e7;" class="fluid" />
                    <p style="font-size:10px; color:#e30613; margin:6px 0 0 0; text-align:center;">&#10007; Konventionell</p>
                  </td>
                  <td width="50%" style="padding:8px 24px 24px 4px;">
                    <img src="${AR_FO_IMG}" alt="Air Revolution Frontal" width="248" style="display:block; width:100%; max-width:248px; height:auto; border-radius:8px; border:1px solid #e4e4e7;" class="fluid" />
                    <p style="font-size:10px; color:#4caf50; margin:6px 0 0 0; text-align:center;">&#10003; Air Revolution</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- CFD Erklärungstext -->
          <tr>
            <td style="padding: 0 40px 32px 40px;" class="padding-mobile">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color:#fafafa; border-radius:8px; border:1px solid #e4e4e7;">
                <tr>
                  <td style="padding:16px 20px;">
                    <p style="font-size:13px; color:#2d2d2d; margin:0; line-height:1.6;">
                      <strong>Was Sie sehen:</strong> <span style="color:#71717a;">Die roten Bereiche zeigen hohe Geschwindigkeit (Hotspots), die blauen Bereiche stehende Luft. Beim konventionellen Turm str&ouml;mt die Luft nur durch ~40% der Lamellen &ndash; der Rest bleibt inaktiv.</span>
                    </p>
                    <p style="font-size:13px; color:#4caf50; margin:12px 0 0 0; line-height:1.6;">
                      Gleichm&auml;&szlig;ige Str&ouml;mungsverteilung = weniger Druck, weniger L&auml;rm, weniger Energie
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Spacer before Vergleichstabelle -->
          <tr>
            <td style="padding:0 0 12px 0; font-size:1px; line-height:1px;">&nbsp;</td>
          </tr>

          <!-- VERGLEICHSTABELLE -->
          <tr>
            <td style="padding: 0 40px 32px 40px;" class="padding-mobile">
              <h2 style="font-family: Arial, Helvetica, sans-serif; font-size:20px; line-height:1.3; color:#2d2d2d; margin:0 0 16px 0; font-weight:700; text-align:center;">
                Konventionell vs. Air Revolution
              </h2>
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="border-radius:8px; overflow:hidden; border:1px solid #e4e4e7;">
                <!-- Header -->
                <tr>
                  <td style="padding:10px 12px; background-color:#fafafa; border-bottom:1px solid #e4e4e7; font-size:11px; color:#71717a; font-weight:600;" width="40%">Kriterium</td>
                  <td style="padding:10px 8px; background-color:#fafafa; border-bottom:1px solid #e4e4e7; font-size:11px; color:#e30613; font-weight:600; text-align:center;" width="30%">Konventionell</td>
                  <td style="padding:10px 8px; background-color:#fafafa; border-bottom:1px solid #e4e4e7; font-size:11px; color:#4caf50; font-weight:600; text-align:center;" width="30%">Air Revolution</td>
                </tr>
                <tr>
                  <td style="padding:10px 12px; border-bottom:1px solid #f4f4f5; font-size:12px; color:#2d2d2d;">Aktive Lamellenfl&auml;che</td>
                  <td style="padding:10px 8px; border-bottom:1px solid #f4f4f5; font-size:12px; color:#e30613; text-align:center;">~40%</td>
                  <td style="padding:10px 8px; border-bottom:1px solid #f4f4f5; font-size:12px; color:#4caf50; text-align:center;">100%</td>
                </tr>
                <tr>
                  <td style="padding:10px 12px; border-bottom:1px solid #f4f4f5; font-size:12px; color:#2d2d2d;">Str&ouml;mungsverteilung</td>
                  <td style="padding:10px 8px; border-bottom:1px solid #f4f4f5; font-size:12px; color:#e30613; text-align:center;">Ungleichm&auml;&szlig;ig</td>
                  <td style="padding:10px 8px; border-bottom:1px solid #f4f4f5; font-size:12px; color:#4caf50; text-align:center;">Gleichm&auml;&szlig;ig</td>
                </tr>
                <tr>
                  <td style="padding:10px 12px; border-bottom:1px solid #f4f4f5; font-size:12px; color:#2d2d2d;">Schallpegel (Praxis)</td>
                  <td style="padding:10px 8px; border-bottom:1px solid #f4f4f5; font-size:12px; color:#e30613; text-align:center;">Deutlich &uuml;ber Planung</td>
                  <td style="padding:10px 8px; border-bottom:1px solid #f4f4f5; font-size:12px; color:#4caf50; text-align:center;">Wie berechnet</td>
                </tr>
                <tr>
                  <td style="padding:10px 12px; border-bottom:1px solid #f4f4f5; font-size:12px; color:#2d2d2d;">Druckverlust</td>
                  <td style="padding:10px 8px; border-bottom:1px solid #f4f4f5; font-size:12px; color:#e30613; text-align:center;">Bis zu 3x h&ouml;her</td>
                  <td style="padding:10px 8px; border-bottom:1px solid #f4f4f5; font-size:12px; color:#4caf50; text-align:center;">Wie simuliert</td>
                </tr>
                <tr>
                  <td style="padding:10px 12px; border-bottom:1px solid #f4f4f5; font-size:12px; color:#2d2d2d;">Str&ouml;mungssimulation</td>
                  <td style="padding:10px 8px; border-bottom:1px solid #f4f4f5; font-size:12px; color:#e30613; text-align:center;">Nicht &uuml;blich</td>
                  <td style="padding:10px 8px; border-bottom:1px solid #f4f4f5; font-size:12px; color:#4caf50; text-align:center;">F&uuml;r jeden Turm</td>
                </tr>
                <tr>
                  <td style="padding:10px 12px; font-size:12px; color:#2d2d2d;">VDI konform</td>
                  <td style="padding:10px 8px; font-size:12px; color:#e30613; text-align:center;">Nein</td>
                  <td style="padding:10px 8px; font-size:12px; color:#4caf50; text-align:center;">Ja</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- SO EINFACH GEHTS - 3 Schritte -->
          <tr>
            <td style="padding: 0 40px 32px 40px;" class="padding-mobile">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color:#e30613; border-radius:12px; overflow:hidden;">
                <tr>
                  <td style="padding:24px 24px 8px 24px; text-align:center;">
                    <h2 style="font-family: Arial, Helvetica, sans-serif; font-size:20px; line-height:1.3; color:#ffffff; margin:0; font-weight:700;">
                      So einfach geht&rsquo;s
                    </h2>
                    <p style="font-size:13px; color:rgba(255,255,255,0.7); margin:8px 0 0 0;">
                      Von der Anfrage bis zur verifizierten L&ouml;sung in drei Schritten.
                    </p>
                  </td>
                </tr>
                <tr>
                  <td style="padding:16px 24px 24px 24px;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td width="33%" style="text-align:center; padding:8px; vertical-align:top;">
                          <div style="font-size:32px; font-weight:700; color:rgba(255,255,255,0.2); line-height:1;">01</div>
                          <div style="font-size:13px; font-weight:700; color:#ffffff; margin-top:8px;">Anforderungen &uuml;bermitteln</div>
                          <div style="font-size:11px; color:rgba(255,255,255,0.7); margin-top:4px; line-height:1.4;">Planungsdaten, Volumenstrom und Schallvorgaben senden</div>
                        </td>
                        <td width="34%" style="text-align:center; padding:8px; vertical-align:top;">
                          <div style="font-size:32px; font-weight:700; color:rgba(255,255,255,0.2); line-height:1;">02</div>
                          <div style="font-size:13px; font-weight:700; color:#ffffff; margin-top:8px;">CFD-Simulation</div>
                          <div style="font-size:11px; color:rgba(255,255,255,0.7); margin-top:4px; line-height:1.4;">Str&ouml;mung simulieren und Geometrie optimieren</div>
                        </td>
                        <td width="33%" style="text-align:center; padding:8px; vertical-align:top;">
                          <div style="font-size:32px; font-weight:700; color:rgba(255,255,255,0.2); line-height:1;">03</div>
                          <div style="font-size:13px; font-weight:700; color:#ffffff; margin-top:8px;">Verifizierte Lieferung</div>
                          <div style="font-size:11px; color:rgba(255,255,255,0.7); margin-top:4px; line-height:1.4;">Optimierter Turm mit dokumentierter Analyse</div>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Spacer before final CTA -->
          <tr>
            <td style="padding:0 0 8px 0; font-size:1px; line-height:1px;">&nbsp;</td>
          </tr>

          <!-- FINAL CTA - Strömungssimulation -->
          <tr>
            <td style="padding: 0 40px 40px 40px; text-align:center;" class="padding-mobile">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" align="center">
                <tr>
                  <td style="background-color:#4caf50; border-radius:10px;">
                    <a href="${LANDING_URL}#vergleich" target="_blank" style="display:inline-block; padding:18px 44px; font-size:16px; font-weight:700; color:#ffffff; text-decoration:none; font-family: Arial, Helvetica, sans-serif;">
                      Hier geht&rsquo;s zur Str&ouml;mungssimulation &rarr;
                    </a>
                  </td>
                </tr>
              </table>
              <p style="font-size:12px; color:#a1a1aa; margin:16px 0 0 0;">
                Interaktive Vergleiche, Echtzeit-Animationen &amp; CFD-Analyse auf einen Blick
              </p>
            </td>
          </tr>

          <!-- DIVIDER -->
          <tr>
            <td style="padding: 0 40px;" class="padding-mobile">
              <hr style="border:none; border-top:1px solid #e4e4e7; margin:0;" />
            </td>
          </tr>

          <!-- CONTACT -->
          <tr>
            <td style="padding: 32px 40px; text-align:center;" class="padding-mobile">
              <p style="font-size:14px; color:#2d2d2d; margin:0 0 4px 0; font-weight:600;">
                Kostenlose Erstberatung
              </p>
              <p style="font-size:13px; color:#71717a; margin:0 0 16px 0;">
                Wir pr&uuml;fen Ihre Berechnung und zeigen das Optimierungspotenzial.
              </p>
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" align="center">
                <tr>
                  <td style="padding:0 12px;">
                    <a href="mailto:anfragen@lab-anlagenbau.de" style="font-size:13px; color:#e30613; text-decoration:none;">
                      &#9993; anfragen@lab-anlagenbau.de
                    </a>
                  </td>
                  <td style="padding:0 12px; border-left:1px solid #e4e4e7;">
                    <a href="tel:+49496391600" style="font-size:13px; color:#e30613; text-decoration:none;">
                      &#9742; 04963 91600
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- FOOTER -->
          <tr>
            <td style="padding: 24px 40px; background-color:#fafafa; border-top:1px solid #e4e4e7; text-align:center;" class="padding-mobile">
              <p style="font-size:11px; color:#a1a1aa; margin:0 0 8px 0;">
                LAB L&uuml;ftungs- und Anlagenbau GmbH &middot; Made in Germany
              </p>
              <p style="font-size:11px; color:#a1a1aa; margin:0;">
                <a href="https://lab-anlagenbau.de/impressum/" style="color:#a1a1aa; text-decoration:underline;">Impressum</a>
                &nbsp;&middot;&nbsp;
                <a href="https://lab-anlagenbau.de/datenschutz/" style="color:#a1a1aa; text-decoration:underline;">Datenschutz</a>
                &nbsp;&middot;&nbsp;
                <a href="https://www.lab-anlagenbau.de" style="color:#a1a1aa; text-decoration:underline;">Website</a>
              </p>
            </td>
          </tr>

        </table>
        <!-- END Email Container -->

      </td>
    </tr>
  </table>

</body>
</html>`;
}

export function EmailTeaser({ onBack }: { onBack: () => void }) {
  const [copied, setCopied] = useState(false);
  const [view, setView] = useState<"preview" | "code">("preview");
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const emailHTML = getEmailHTML();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(emailHTML);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // fallback
      const ta = document.createElement("textarea");
      ta.value = emailHTML;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f4f5]" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Toolbar */}
      <div className="sticky top-0 z-50 bg-white border-b border-[#e4e4e7] shadow-sm">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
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
      <div className="max-w-4xl mx-auto px-4 py-4">
        <div className="bg-white border border-[#e4e4e7] rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <div className="flex-1">
            <h2 className="text-sm text-[#2d2d2d]" style={{ fontWeight: 600 }}>E-Mail Teaser &ndash; &bdquo;Ihre VDI-Berechnung hat einen Fehler&ldquo;</h2>
            <p className="text-xs text-[#71717a] mt-1">
              Tabellen-basiertes Layout &middot; Outlook-kompatibel &middot; Responsive &middot; 600px Breite &middot; Inline-CSS
            </p>
          </div>
          <div className="flex gap-2 text-xs text-[#a1a1aa]">
            <span className="px-2 py-1 bg-[#f4f4f5] rounded">~8 KB</span>
            <span className="px-2 py-1 bg-[#f4f4f5] rounded">Kein JavaScript</span>
            <span className="px-2 py-1 bg-[#f4f4f5] rounded">Alle Clients</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 pb-12">
        {view === "preview" ? (
          <div className="flex justify-center">
            <div className="w-full max-w-[640px] bg-[#f4f4f5] rounded-xl overflow-hidden border border-[#e4e4e7] shadow-lg">
              {/* Fake email client header */}
              <div className="bg-white border-b border-[#e4e4e7] p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                </div>
                <div className="space-y-1.5 text-xs">
                  <div className="flex gap-2">
                    <span className="text-[#a1a1aa] w-12">Von:</span>
                    <span className="text-[#2d2d2d">LAB L&uuml;ftungs- &amp; Anlagenbau GmbH &lt;anfragen@lab-anlagenbau.de&gt;</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-[#a1a1aa] w-12">An:</span>
                    <span className="text-[#71717a]">planer@ingenieurbuero.de</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-[#a1a1aa] w-12">Betreff:</span>
                    <span className="text-[#2d2d2d]" style={{ fontWeight: 600 }}>Ihre VDI-Berechnung hat einen Fehler</span>
                  </div>
                </div>
              </div>
              {/* Email render */}
              <iframe
                ref={iframeRef}
                srcDoc={emailHTML}
                title="Email Preview"
                className="w-full border-0"
                style={{ height: "3200px", background: "#f4f4f5" }}
                sandbox="allow-same-origin"
              />
            </div>
          </div>
        ) : (
          <div className="bg-[#1e1e1e] rounded-xl border border-[#333] overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 bg-[#2d2d2d] border-b border-[#333]">
              <span className="text-xs text-[#a1a1aa]">email-teaser.html</span>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 text-xs text-[#a1a1aa] hover:text-white transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#4caf50]" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? "Kopiert!" : "Kopieren"}
              </button>
            </div>
            <pre className="p-4 text-xs text-[#d4d4d4] overflow-auto max-h-[70vh] leading-relaxed">
              <code>{emailHTML}</code>
            </pre>
          </div>
        )}
      </div>

      {/* Usage Hints */}
      <div className="max-w-4xl mx-auto px-4 pb-12">
        <div className="bg-white border border-[#e4e4e7] rounded-xl p-6">
          <h3 className="text-sm text-[#2d2d2d] mb-4" style={{ fontWeight: 600 }}>Verwendung</h3>
          <div className="grid sm:grid-cols-3 gap-4 text-xs text-[#71717a]">
            <div className="p-4 bg-[#fafafa] rounded-lg border border-[#e4e4e7]">
              <div className="text-[#e30613] mb-2" style={{ fontWeight: 600 }}>1. HTML kopieren</div>
              <p>Klicken Sie auf &bdquo;HTML kopieren&ldquo; &ndash; der vollst&auml;ndige E-Mail-Code wird in die Zwischenablage kopiert.</p>
            </div>
            <div className="p-4 bg-[#fafafa] rounded-lg border border-[#e4e4e7]">
              <div className="text-[#e30613] mb-2" style={{ fontWeight: 600 }}>2. In E-Mail-Tool einf&uuml;gen</div>
              <p>F&uuml;gen Sie den HTML-Code in Mailchimp, Brevo, CleverReach oder Ihren SMTP-Client ein (HTML-Modus).</p>
            </div>
            <div className="p-4 bg-[#fafafa] rounded-lg border border-[#e4e4e7]">
              <div className="text-[#e30613] mb-2" style={{ fontWeight: 600 }}>3. Versenden</div>
              <p>Betreff: <em>&bdquo;Ihre VDI-Berechnung hat einen Fehler&ldquo;</em> &ndash; immer einen Testversand machen!</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
"use client";

import "./ProcessExplainer.css";

export type ProcessKind = "flush" | "pacFlush" | "descale" | "probio" | "soften";

const details = {
  flush: { eyebrow: "DÉSEMBOUAGE · ACTION CURATIVE", title: "Évacuer les boues", start: "Dépôts ferreux", end: "Circuit nettoyé", color: "#80d8ed" },
  pacFlush: { eyebrow: "PAC · ACTION CURATIVE", title: "Désembouer l’échangeur", start: "Échangeur encrassé", end: "Débit restauré", color: "#80d8ed" },
  descale: { eyebrow: "DÉTARTRAGE · ACTION CURATIVE", title: "Nettoyer l’échangeur ECS", start: "Tartre sur les parois", end: "Passage dégagé", color: "#8cd8ee" },
  probio: { eyebrow: "CONTRÔLE ET DÉSINFECTION ECS", title: "Injection pilotée", start: "Risque confirmé", end: "Réseau traité", color: "#8ddfe5" },
  soften: { eyebrow: "ADOUCISSEMENT · PROTECTION ECS", title: "La résine retient la dureté", start: "Calcium et magnésium", end: "Eau adoucie en sortie", color: "#8ddfe5" },
} as const;

export function ProcessExplainer({ kind }: { kind: ProcessKind }) {
  const content = details[kind];
  return <div className={`process-explainer process-${kind}`} role="img" aria-label={`${content.title} : ${content.start}, puis ${content.end}`}>
    <div className="process-heading"><small>{content.eyebrow}</small><strong>{content.title}</strong></div>
    <svg viewBox="0 0 720 410" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      <defs><linearGradient id={`process-water-${kind}`} x1="0" x2="1"><stop stopColor="#1b72a6"/><stop offset="1" stopColor={content.color}/></linearGradient></defs>
      <path className="process-pipe-shell" d="M95 195 H655" />
      <path className="process-flow" d="M95 195 H655" stroke={`url(#process-water-${kind})`} />
      {kind === "descale" && <>
        <rect x="275" y="112" width="160" height="165" rx="10" className="process-machine" />
        {[0,1,2,3,4,5].map(i=><path key={i} d={`M${288+i*24} 126 V263`} className="process-exchanger"/>)}
        <path d="M350 110 V62 H510" className="process-hose" />
        <rect x="510" y="40" width="95" height="65" rx="8" className="process-pump" />
        <circle cx="558" cy="72" r="17" className="process-pump-head" />
        <path className="process-deposit" d="M210 177 Q230 185 250 177 M455 177 Q475 185 495 177" />
      </>}
      {(kind === "flush" || kind === "pacFlush") && <>
        <rect x="260" y="102" width="190" height="180" rx="8" className="process-machine" />
        {[0,1,2,3,4,5,6].map(i=><path key={i} d={`M${278+i*24} 118 V267`} className="process-exchanger"/>)}
        <path d="M160 194 V335 H550 V194" className="process-hose" />
        <rect x="300" y="301" width="110" height="72" rx="9" className="process-pump" />
        <circle cx="350" cy="337" r="18" className="process-pump-head" />
        {[220,250,280,310].map((x,i)=><circle key={i} cx={x} cy={195} r="6" className="process-debris" />)}
      </>}
      {kind === "probio" && <>
        <rect x="275" y="62" width="150" height="72" rx="8" className="process-pump" />
        <circle cx="350" cy="98" r="20" className="process-pump-head" />
        <path d="M350 135 V175" className="process-hose" />
        <path d="M485 175 V120 H565" className="process-hose" />
        <circle cx="570" cy="120" r="18" className="process-pump-head" />
        {[220,245,470,495].map((x,i)=><circle key={i} cx={x} cy={195} r="7" className="process-debris" />)}
      </>}
      {kind === "soften" && <>
        <rect x="290" y="85" width="145" height="225" rx="45" className="process-machine" />
        {[0,1,2,3].map(i => <circle key={i} cx={321+(i%2)*75} cy={133+Math.floor(i/2)*115} r="19" className="process-resin" />)}
        <path d="M95 195 H275 M450 195 H655" className="process-hose" />
        <text x="168" y="150" className="process-ion">Ca²⁺ · Mg²⁺</text>
        <text x="496" y="150" className="process-ion">Eau adoucie</text>
      </>}
    </svg>
    <div className="process-foot"><span>{content.start}</span><span className="process-arrow">→</span><strong>{content.end}</strong></div>
  </div>;
}

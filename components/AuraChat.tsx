import type { Locale } from "@/content/site";

// Maqueta ilustrativa de una conversación (no son datos reales de clientes).
const script: Record<Locale, { from: "lead" | "aura"; text: string }[]> = {
  en: [
    { from: "lead", text: "Hi! Do you build websites with online booking?" },
    { from: "aura", text: "Yes 🙌 We build fast, bilingual sites with booking built in. What kind of business is it?" },
    { from: "lead", text: "A small clinic. Could we talk this week?" },
    { from: "aura", text: "Of course. Thursday at 3:00 pm works — Google Meet or phone call?" },
  ],
  es: [
    { from: "lead", text: "¡Hola! ¿Hacen webs con agenda en línea?" },
    { from: "aura", text: "Sí 🙌 Hacemos webs rápidas y bilingües con la agenda integrada. ¿Qué tipo de negocio es?" },
    { from: "lead", text: "Una clínica pequeña. ¿Podemos hablar esta semana?" },
    { from: "aura", text: "Claro. El jueves a las 3:00 pm hay espacio: ¿Google Meet o llamada?" },
  ],
};

export default function AuraChat({ locale }: { locale: Locale }) {
  const booked = locale === "en" ? "Call booked · Thu 3:00 pm" : "Llamada agendada · jue 3:00 pm";
  const caption = locale === "en" ? "Illustrative conversation" : "Conversación ilustrativa";
  return (
    <div className="relative self-center rounded-2xl border border-line bg-[#07101a] p-4 sm:p-5" aria-label={caption} role="img">
      <div className="mb-4 flex items-center gap-3 border-b border-line pb-3">
        <span className="grid size-9 place-items-center rounded-full bg-accent font-display text-sm font-bold text-accent-ink">A</span>
        <div className="leading-tight">
          <p className="text-sm font-medium">Aura · Pura Technologies</p>
          <p className="flex items-center gap-1.5 font-mono text-[11px] text-muted">
            <span className="pulse-dot inline-block size-1.5 rounded-full bg-accent" /> online
          </p>
        </div>
      </div>
      <ul className="space-y-2.5" aria-hidden="true">
        {script[locale].map((m, i) => (
          <li key={i} className={`flex ${m.from === "lead" ? "justify-end" : "justify-start"}`}>
            <span
              className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-[13px] leading-snug ${
                m.from === "lead" ? "rounded-br-md bg-wa text-ink" : "rounded-bl-md bg-surface-2 text-ink"
              }`}
            >
              {m.text}
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center gap-2 rounded-xl border border-accent/30 bg-accent/10 px-3 py-2 font-mono text-[11px] text-accent">
        <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M3 8.5l3 3 7-7" />
        </svg>
        {booked}
      </div>
      <p className="mt-3 text-right font-mono text-[10px] uppercase tracking-wider text-faint">{caption}</p>
    </div>
  );
}

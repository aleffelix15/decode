import { AlertTriangle, MessageCircle, Phone } from "lucide-react";
import { C, rgba } from "../theme";

/* Canais conferidos em gov.br (serviço "Denunciar e buscar ajuda a vítimas
   de violência contra mulheres"). */
const CHANNELS = [
  { href: "tel:190", icon: AlertTriangle, title: "Polícia Militar: 190", sub: "Perigo acontecendo agora", color: C.red },
  { href: "tel:180", icon: Phone, title: "Ligue 180", sub: "Gratuito, 24 horas, todos os dias", color: C.lilacBright },
  { href: "https://wa.me/556196100180", icon: MessageCircle, title: "WhatsApp do 180", sub: "(61) 9610-0180, para quem não pode falar alto", color: C.lilacBright },
];

export function HelpChannels() {
  return (
    <div>
      <ul className="flex flex-col gap-2">
        {CHANNELS.map(({ href, icon: Icon, title, sub, color }) => (
          <li key={href}>
            <a
              href={href}
              {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="flex items-center gap-3 p-3 min-h-[56px] rounded-lg border text-left focus:outline-none focus-visible:ring-2"
              style={{ background: C.panel2, borderColor: rgba(C.lilac, 0.35), color: C.text }}
            >
              <Icon size={18} style={{ color }} className="shrink-0" aria-hidden="true" />
              <span className="min-w-0">
                <span className="block text-sm font-bold">{title}</span>
                <span className="block text-xs" style={{ color: C.sub }}>{sub}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className="text-xs mt-3 leading-normal" style={{ color: C.sub }}>
        A ligação e a conversa podem ficar registradas no aparelho. Se alguém olha seu celular, apague depois ou use o de uma pessoa de confiança.
      </p>
    </div>
  );
}

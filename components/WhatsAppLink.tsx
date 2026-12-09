"use client"

import { track } from "@vercel/analytics"
import { whatsappUrl } from "@/lib/constants"

type WhatsAppLinkProps = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  /** Mensaje que se precarga en WhatsApp */
  message?: string
  /** Desde dónde se hizo clic (se registra en Vercel Analytics) */
  origin: string
}

export const DEFAULT_WHATSAPP_MESSAGE = "Hola, quiero más información."

export default function WhatsAppLink({
  message = DEFAULT_WHATSAPP_MESSAGE,
  origin,
  onClick,
  children,
  ...props
}: WhatsAppLinkProps) {
  return (
    <a
      {...props}
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(event) => {
        track("whatsapp_click", { origen: origin })
        onClick?.(event)
      }}
    >
      {children}
    </a>
  )
}

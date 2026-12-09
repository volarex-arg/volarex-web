"use client"

import { useEffect, useRef } from "react"

type AutoplayVideoProps = {
  src: string
  poster: string
  className?: string
  style?: React.CSSProperties
}

/**
 * Video decorativo en loop, sin sonido.
 * Muestra una imagen de portada mientras carga y se pausa
 * si el usuario tiene activada la opción "reducir movimiento".
 */
export default function AutoplayVideo({ src, poster, className, style }: AutoplayVideoProps) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const apply = () => {
      if (media.matches) video.pause()
      else video.play().catch(() => {})
    }
    apply()
    media.addEventListener("change", apply)
    return () => media.removeEventListener("change", apply)
  }, [])

  return (
    <video
      ref={ref}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      poster={poster}
      aria-hidden="true"
      className={className}
      style={style}
    >
      <source src={src} type="video/mp4" />
    </video>
  )
}

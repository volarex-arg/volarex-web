import Image from "next/image"
import AutoplayVideo from "@/components/AutoplayVideo"
import { CASES, LOGOS } from "@/lib/clientes"

/* Clases hardcodeadas para que Tailwind las incluya en el build */
const SLIDE_CLASSES = [
  "col-start-1 row-start-1 opacity-0 pointer-events-none transition-opacity duration-500 peer-checked/c0:opacity-100 peer-checked/c0:pointer-events-auto",
  "col-start-1 row-start-1 opacity-0 pointer-events-none transition-opacity duration-500 peer-checked/c1:opacity-100 peer-checked/c1:pointer-events-auto",
  "col-start-1 row-start-1 opacity-0 pointer-events-none transition-opacity duration-500 peer-checked/c2:opacity-100 peer-checked/c2:pointer-events-auto",
]

const ArrowLeft = () => (
  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
  </svg>
)

const ArrowRight = () => (
  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
)

const btnClass = "absolute inset-0 flex items-center justify-center rounded-full bg-volarex-carbon border border-white/10 cursor-pointer hover:bg-volarex-yellow/20 transition-colors"

export default function TrabajosRealizados() {
  return (
    <section id="casos" className="py-16 px-6 scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl tracking-[0.35em] text-volarex-yellow font-semibold uppercase">TRABAJOS REALIZADOS</h1>
        </div>

        {/* Slider — CSS puro, sin JavaScript */}
        <div className="relative">

          {/* Flechas laterales desktop */}
          <div className="hidden md:block absolute left-0 -translate-x-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10">
            <label htmlFor="caso-2" aria-label="Caso anterior" className={`slide-prev-0 ${btnClass}`}><ArrowLeft /></label>
            <label htmlFor="caso-0" aria-label="Caso anterior" className={`slide-prev-1 ${btnClass}`}><ArrowLeft /></label>
            <label htmlFor="caso-1" aria-label="Caso anterior" className={`slide-prev-2 ${btnClass}`}><ArrowLeft /></label>
          </div>
          <div className="hidden md:block absolute right-0 translate-x-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10">
            <label htmlFor="caso-1" aria-label="Caso siguiente" className={`slide-next-0 ${btnClass}`}><ArrowRight /></label>
            <label htmlFor="caso-2" aria-label="Caso siguiente" className={`slide-next-1 ${btnClass}`}><ArrowRight /></label>
            <label htmlFor="caso-0" aria-label="Caso siguiente" className={`slide-next-2 ${btnClass}`}><ArrowRight /></label>
          </div>

          {/* Grid: radio inputs + slides como hermanos directos */}
          <div className="grid">
            <input type="radio" name="casos" id="caso-0" defaultChecked className="peer/c0 sr-only" />
            <input type="radio" name="casos" id="caso-1" className="peer/c1 sr-only" />
            <input type="radio" name="casos" id="caso-2" className="peer/c2 sr-only" />

            {CASES.map((c, i) => (
              <div key={c.id} className={SLIDE_CLASSES[i]}>
                <div className="bg-volarex-carbon rounded-2xl p-6 max-w-5xl mx-auto w-full flex flex-col gap-4">

                  {/* Header */}
                  <div className="flex items-center gap-4">
                    {c.logo && (
                      <div className="relative h-12 w-24 flex-shrink-0">
                        <Image src={c.logo} alt={c.title} fill sizes="96px" className="object-contain object-left" />
                      </div>
                    )}
                    <div>
                      <h3 className="text-2xl font-bold text-white">{c.title}</h3>
                      <p className="text-white/50 text-base">{c.subtitle}</p>
                    </div>
                  </div>

                  {/* Imágenes + texto */}
                  <div className="grid md:grid-cols-2 gap-6 flex-1">
                    <div className="grid grid-cols-2 gap-3 h-full">
                      {c.images.map((img, j) => (
                        <div key={j} className="relative h-full min-h-56 overflow-hidden rounded-xl">
                          {'isVideo' in img && img.isVideo ? (
                            <AutoplayVideo
                              src={img.src}
                              poster={'poster' in img ? img.poster : ""}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <Image
                              src={img.src}
                              alt={img.label ? `${c.title} — ${img.label.toLowerCase()} de la limpieza` : `Trabajo de limpieza para ${c.title}`}
                              fill
                              sizes="(min-width: 768px) 25vw, 50vw"
                              className="object-cover"
                              style={'objectPosition' in img ? { objectPosition: img.objectPosition } : undefined}
                            />
                          )}
                          {img.label && (
                            <span className={`absolute top-2 left-2 text-xs font-semibold px-2 py-0.5 rounded-full tracking-wide ${img.labelStyle}`}>
                              {img.label}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-col gap-4">
                      <p className="text-white/70 text-lg">{c.description}</p>
                      <div className="bg-volarex-gray rounded-xl p-4 border border-volarex-yellow/20 relative">
                        <span className="text-volarex-yellow text-3xl font-serif leading-none absolute top-3 left-4 opacity-60">"</span>
                        <p className="text-white/80 italic text-base pl-7 pr-2">{c.quote}</p>
                        <div className="mt-3 pl-7 flex items-center gap-2">
                          <div className="w-6 h-px bg-volarex-yellow/50"></div>
                          <p className="text-volarex-yellow text-xs font-semibold tracking-wide">{c.quoteAuthor}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navegación: flechas mobile + dots */}
        <div className="flex justify-center items-center gap-3 mt-6">

          {/* Flechas prev mobile */}
          <div className="relative w-10 h-10 md:hidden">
            <label htmlFor="caso-2" aria-label="Caso anterior" className={`slide-prev-0 ${btnClass}`}><ArrowLeft /></label>
            <label htmlFor="caso-0" aria-label="Caso anterior" className={`slide-prev-1 ${btnClass}`}><ArrowLeft /></label>
            <label htmlFor="caso-1" aria-label="Caso anterior" className={`slide-prev-2 ${btnClass}`}><ArrowLeft /></label>
          </div>

          {/* Dots */}
          <label htmlFor="caso-0" aria-label="Ver caso 1" className="slide-dot-0 cursor-pointer h-2 w-2 bg-white/30 rounded-full transition-all duration-300" />
          <label htmlFor="caso-1" aria-label="Ver caso 2" className="slide-dot-1 cursor-pointer h-2 w-2 bg-white/30 rounded-full transition-all duration-300" />
          <label htmlFor="caso-2" aria-label="Ver caso 3" className="slide-dot-2 cursor-pointer h-2 w-2 bg-white/30 rounded-full transition-all duration-300" />

          {/* Flechas next mobile */}
          <div className="relative w-10 h-10 md:hidden">
            <label htmlFor="caso-1" aria-label="Caso siguiente" className={`slide-next-0 ${btnClass}`}><ArrowRight /></label>
            <label htmlFor="caso-2" aria-label="Caso siguiente" className={`slide-next-1 ${btnClass}`}><ArrowRight /></label>
            <label htmlFor="caso-0" aria-label="Caso siguiente" className={`slide-next-2 ${btnClass}`}><ArrowRight /></label>
          </div>

        </div>

        {/* Logos clientes */}
        <div className="mt-16 border-t border-white/10 pt-10">
          <p className="text-center text-volarex-yellow text-2xl font-semibold uppercase tracking-widest mb-8">Empresas que confiaron en nosotros</p>
          <div className="flex flex-col items-center gap-8">
            <div className="flex items-center justify-center gap-10 flex-wrap">
              {LOGOS.slice(0, 4).map((logo) => (
                <div key={logo.alt} className="relative w-36 h-24">
                  <Image src={logo.src} alt={logo.alt} fill sizes="144px" className={`object-contain opacity-70 hover:opacity-100 transition-opacity ${logo.className}`} />
                </div>
              ))}
            </div>
            <div className="flex items-center justify-center gap-10 flex-wrap">
              {LOGOS.slice(4).map((logo) => (
                <div key={logo.alt} className="relative w-36 h-24">
                  <Image src={logo.src} alt={logo.alt} fill sizes="144px" className={`object-contain opacity-70 hover:opacity-100 transition-opacity ${logo.className}`} />
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

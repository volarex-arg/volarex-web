import Image from "next/image"
import Link from "next/link"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import AutoplayVideo from "@/components/AutoplayVideo"
import WhatsAppLink from "@/components/WhatsAppLink"
import { Button } from "@/components/ui/button"
import { CASES, LOGOS } from "@/lib/clientes"
import { createPageMetadata } from "@/lib/site"

export const metadata = createPageMetadata({
  title: "Volarex | Limpieza con drones en Argentina",
  description:
    "Limpieza técnica con drones para edificios, industrias, galpones y superficies de difícil acceso. Limpieza de locales comerciales con equipamiento especializado.",
  path: "/",
})

const SERVICIOS = [
  {
    title: "Edificios",
    description: "Fachadas, vidrios y sectores elevados, con el método adecuado para cada edificio.",
  },
  {
    title: "Industrias y galpones",
    description: "Cerramientos, cubiertas, tanques y grandes superficies de difícil acceso.",
  },
  {
    title: "Locales comerciales",
    description: "Hidrolavado profesional, equipamiento especializado y palos extensibles.",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-volarex-gray text-white scroll-smooth">

      <Header />

      {/* Hero */}
      <section id="inicio" className="relative text-center px-6 scroll-mt-24 overflow-hidden min-h-[130vh] flex items-center justify-center">
        {/* Video de fondo */}
        <AutoplayVideo
          src="/casos/video-pag-principal.mp4"
          poster="/casos/video-pag-principal-poster.webp"
          className="absolute inset-0 w-full h-full object-cover object-[center_20%] z-0"
        />
        {/* Overlay oscuro */}
        <div className="absolute inset-0 bg-black/60 z-10" />
        {/* Gradiente superior */}
        <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-t from-transparent to-volarex-gray z-10" />
        {/* Gradiente inferior */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-b from-transparent to-volarex-gray z-10" />
        {/* Contenido */}
        <div className="relative z-20 max-w-5xl mx-auto">
          <h1 className="mb-4">
            <span className="block text-6xl md:text-8xl font-extrabold tracking-wide text-volarex-yellow">
              VOLAREX
            </span>
            <span className="mt-3 block text-xl md:text-2xl font-semibold uppercase tracking-[0.2em] text-white">
              Limpieza con drones y en altura
            </span>
          </h1>
          <p className="text-2xl md:text-3xl text-white/75 mb-10">
            Limpiamos donde otros no llegan
          </p>
          <div className="mb-28 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="rounded-full bg-volarex-yellow px-8 text-base font-bold text-volarex-gray hover:bg-volarex-yellow/90"
            >
              <WhatsAppLink message="Hola, quiero pedir una cotización." origin="inicio-hero">
                Pedir cotización
              </WhatsAppLink>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-white/40 bg-transparent px-8 text-base text-white hover:bg-white/10 hover:text-white"
            >
              <Link href="/servicios">Ver servicios</Link>
            </Button>
          </div>
          <h2 className="text-3xl md:text-4xl tracking-[0.35em] text-volarex-yellow font-semibold uppercase mb-4">NOSOTROS</h2>
          <p className="text-white/75 text-lg md:text-xl max-w-3xl mx-auto mb-12">
            Somos una empresa de limpieza que aplica tecnología para resolver trabajos complejos. En edificios, industrias, galpones y otras superficies de difícil acceso utilizamos drones cuando la evaluación técnica lo requiere. Para locales comerciales y concesionarias trabajamos con sistemas profesionales de hidrolavado, equipamiento especializado y palos extensibles.
            <br /><br />
            Nuestro enfoque reduce los riesgos operativos y la exposición de personas a trabajos en altura, permitiéndonos ejecutar cada proyecto de manera segura, eficiente y profesional.
            <br /><br />
            Contamos con las certificaciones correspondientes de ANAC para realizar operaciones de limpieza con drones, además de pilotos habilitados y protocolos de seguridad adaptados a cada entorno.
          </p>
        </div>
      </section>

      {/* Servicio destacado: drones */}
      <section
        aria-labelledby="limpieza-con-drones-home"
        className="border-y border-white/10 bg-volarex-carbon px-6 py-20 md:py-28"
      >
        <div className="mx-auto max-w-5xl rounded-3xl border border-white/10 bg-volarex-gray p-8 md:p-12">
          <div className="grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:items-center">
            <div>
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-volarex-yellow md:text-base">
                Servicio destacado
              </p>
              <h2
                id="limpieza-con-drones-home"
                className="mb-5 text-3xl font-extrabold leading-tight md:text-5xl"
              >
                Limpieza con drones
              </h2>
              <p className="max-w-2xl text-lg leading-relaxed text-white/70 md:text-xl">
                Una solución tecnológica para edificios, industrias, galpones y superficies de difícil acceso, con pilotos habilitados y planificación técnica para cada proyecto.
              </p>
            </div>

            <div className="flex flex-col gap-5 lg:items-start">
              <ul className="space-y-3 text-base font-semibold text-white/80">
                {["Menor exposición en altura", "Acceso a sectores complejos", "Operaciones planificadas"].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-volarex-yellow" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button
                asChild
                size="lg"
                className="rounded-full bg-volarex-yellow px-8 font-bold text-volarex-gray hover:bg-volarex-yellow/90"
              >
                <Link href="/limpieza-con-drones">Conocer el servicio</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Servicios */}
      <section aria-labelledby="servicios-home" className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-volarex-yellow md:text-base">
              Servicios
            </p>
            <h2 id="servicios-home" className="text-3xl font-bold md:text-4xl">
              Soluciones para cada tipo de superficie
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {SERVICIOS.map((servicio) => (
              <article
                key={servicio.title}
                className="flex flex-col rounded-2xl border border-white/10 bg-volarex-carbon p-7"
              >
                <h3 className="mb-3 text-2xl font-bold text-volarex-yellow">{servicio.title}</h3>
                <p className="mb-6 leading-relaxed text-white/70">{servicio.description}</p>
                <Link
                  href="/servicios"
                  className="mt-auto font-semibold text-white underline-offset-4 hover:text-volarex-yellow hover:underline"
                >
                  Ver más →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonios */}
      <section aria-labelledby="testimonios-home" className="bg-volarex-carbon px-6 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-volarex-yellow md:text-base">
              Trabajos realizados
            </p>
            <h2 id="testimonios-home" className="text-3xl font-bold md:text-4xl">
              Lo que dicen nuestros clientes
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {CASES.map((caso) => (
              <figure
                key={caso.id}
                className="flex flex-col rounded-2xl border border-volarex-yellow/20 bg-volarex-gray p-7"
              >
                <span className="mb-2 font-serif text-4xl leading-none text-volarex-yellow/70" aria-hidden="true">“</span>
                <blockquote className="mb-6 italic leading-relaxed text-white/80">{caso.quote}</blockquote>
                <figcaption className="mt-auto">
                  <p className="text-sm font-semibold text-volarex-yellow">{caso.quoteAuthor}</p>
                  <p className="text-sm text-white/50">{caso.subtitle}</p>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-white/40 bg-transparent px-8 text-white hover:bg-white/10 hover:text-white"
            >
              <Link href="/trabajos-realizados">Ver los trabajos</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Clientes */}
      <section aria-labelledby="clientes-home" className="px-6 py-16 md:py-20">
        <div className="mx-auto max-w-6xl">
          <h2
            id="clientes-home"
            className="mb-10 text-center text-xl font-semibold uppercase tracking-widest text-volarex-yellow md:text-2xl"
          >
            Empresas que confiaron en nosotros
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-8">
            {LOGOS.map((logo) => (
              <div key={logo.alt} className="relative h-20 w-32">
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  fill
                  sizes="128px"
                  className={`object-contain opacity-70 transition-opacity hover:opacity-100 ${logo.className}`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="px-6 pb-20 md:pb-28">
        <div className="mx-auto max-w-4xl rounded-3xl bg-volarex-yellow p-10 text-center text-volarex-gray md:p-14">
          <h2 className="mb-4 text-3xl font-extrabold md:text-4xl">¿Tenés un trabajo de limpieza en altura?</h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-volarex-gray/80">
            Contanos qué necesitás y compartinos la ubicación y algunas fotos del lugar. Te respondemos con los próximos pasos.
          </p>
          <Button
            asChild
            size="lg"
            className="rounded-full bg-volarex-gray px-8 font-bold text-white hover:bg-volarex-gray/90"
          >
            <WhatsAppLink message="Hola, quiero pedir una cotización." origin="inicio-cta-final">
              Pedir cotización
            </WhatsAppLink>
          </Button>
        </div>
      </section>

      <Footer showAnac />

    </div>
  )
}

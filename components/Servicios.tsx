import Image from "next/image"
import { Button } from "@/components/ui/button"
import AutoplayVideo from "@/components/AutoplayVideo"
import WhatsAppLink from "@/components/WhatsAppLink"

export default function Servicios() {
  return (
    <>
      {/* Servicios */}
      <section id="servicios" className="pt-11 pb-20 px-6 scroll-mt-24">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl tracking-[0.35em] text-volarex-yellow font-semibold uppercase mb-4">SERVICIOS</h1>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Soluciones para cada necesidad</h2>
          <p className="text-white/70 text-lg md:text-xl mb-12 max-w-3xl mx-auto">
            Trabajamos en: casas, edificios, consorcios, galpones, industrias, depósitos, concesionarios, shoppings y supermercados.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Columna 1 - Edificios */}
            <div className="flex flex-col gap-4">
              <div className="rounded-2xl overflow-hidden aspect-[4/3]">
                <AutoplayVideo
                  src="/casos/video-vidrios.mp4"
                  poster="/casos/video-vidrios-poster.webp"
                  className="w-full h-full object-cover object-[center_15%]"
                />
              </div>
              <div className="bg-volarex-carbon rounded-2xl p-6 flex flex-col flex-1">
                <h3 className="text-2xl font-bold text-white mb-3">Edificios</h3>
                <Button
                  asChild
                  className="w-full rounded-full bg-volarex-yellow text-volarex-gray hover:bg-volarex-yellow/90 font-semibold mt-auto"
                >
                  <WhatsAppLink message="Hola, quiero cotizar la limpieza de un edificio." origin="servicios-edificios">
                    Cotizar
                  </WhatsAppLink>
                </Button>
              </div>
            </div>

            {/* Columna 2 - Industrias y Galpones */}
            <div className="flex flex-col gap-4">
              <div className="rounded-2xl overflow-hidden aspect-[4/3]">
                <AutoplayVideo
                  src="/video-fachadas.mp4"
                  poster="/video-fachadas-poster.webp"
                  className="w-full h-full object-cover object-[center_20%]"
                />
              </div>
              <div className="bg-volarex-carbon rounded-2xl p-6 flex flex-col flex-1">
                <h3 className="text-2xl font-bold text-white mb-3">Industrias y Galpones</h3>
                <Button
                  asChild
                  className="w-full rounded-full bg-volarex-yellow text-volarex-gray hover:bg-volarex-yellow/90 font-semibold mt-auto"
                >
                  <WhatsAppLink message="Hola, quiero cotizar la limpieza de una industria o galpón." origin="servicios-industrias">
                    Cotizar
                  </WhatsAppLink>
                </Button>
              </div>
            </div>

            {/* Columna 3 - Locales Comerciales */}
            <div className="flex flex-col gap-4">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
                <Image
                  src="/limpieza-locales.webp"
                  alt="Limpieza profesional de los ventanales de un local comercial"
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover object-[center_65%]"
                />
              </div>
              <div className="bg-volarex-carbon rounded-2xl p-6 flex flex-col flex-1">
                <h3 className="text-2xl font-bold text-white mb-3">Locales Comerciales</h3>
                <Button
                  asChild
                  className="w-full rounded-full bg-volarex-yellow text-volarex-gray hover:bg-volarex-yellow/90 font-semibold mt-auto"
                >
                  <WhatsAppLink message="Hola, quiero cotizar la limpieza de un local comercial." origin="servicios-locales">
                    Cotizar
                  </WhatsAppLink>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Proceso */}
      <section id="proceso" className="py-20 px-6 scroll-mt-24">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-3xl md:text-4xl tracking-[0.35em] text-volarex-yellow font-semibold uppercase mb-12">PROCESO</p>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-volarex-yellow text-volarex-gray flex items-center justify-center text-2xl font-bold mb-6">
                1
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Contanos el trabajo</h3>
              <p className="text-white/70 text-lg md:text-xl">
                Seleccioná el servicio que necesitás, compartinos la ubicación y adjuntá fotos o videos del lugar. También podés coordinar una visita técnica para evaluar el trabajo en detalle.
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-volarex-yellow text-volarex-gray flex items-center justify-center text-2xl font-bold mb-6">
                2
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Agendá un turno tentativo</h3>
              <p className="text-white/70 text-lg md:text-xl">Te confirmamos disponibilidad y próximos pasos a seguir por WhatsApp.</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-volarex-yellow text-volarex-gray flex items-center justify-center text-2xl font-bold mb-6">
                3
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Coordinamos y ejecutamos</h3>
              <p className="text-white/70 text-lg md:text-xl">Nos ocupamos de la operación completa en el día acordado, con personal especializado y el equipo adecuado para cada trabajo.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Visita técnica */}
      <section className="py-12 px-6">
        <div className="max-w-4xl mx-auto bg-volarex-carbon rounded-2xl p-10 text-center">
          <h3 className="text-3xl font-bold text-volarex-yellow mb-4">Visita técnica</h3>
          <p className="text-white/70">
            Evaluamos el lugar, definimos el método de trabajo y revisamos las condiciones de seguridad. Luego te enviamos la cotización por WhatsApp.
          </p>
        </div>
      </section>
    </>
  )
}

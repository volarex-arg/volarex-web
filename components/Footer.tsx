import Image from "next/image"

export default function Footer({ showAnac = false }: { showAnac?: boolean }) {
  return (
    <footer className="py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col items-center justify-center gap-6">
        {showAnac && (
          <Image
            src="/anac-certificado.webp"
            alt="Certificación ANAC"
            width={400}
            height={392}
            sizes="96px"
            className="h-16 w-auto object-contain"
          />
        )}
        <Image
          src="/VOLAREX-logo-recortado.webp"
          alt="Volarex"
          width={800}
          height={394}
          sizes="312px"
          className="w-[19.5rem] h-auto object-contain"
        />
      </div>
    </footer>
  )
}

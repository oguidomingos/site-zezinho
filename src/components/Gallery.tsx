import { useState } from 'react'
import { X } from 'lucide-react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const base = import.meta.env.BASE_URL

const photos = [
  {
    src: `${base}photos/carne-sol-closeup.jpg`,
    alt: 'Close-up da carne de sol com queijo coalho',
    span: 'col-span-2 row-span-2',
  },
  {
    src: `${base}photos/facade.jpg`,
    alt: 'Fachada externa do Zezinho Restaurante',
    span: '',
  },
  {
    src: `${base}photos/carne-sol-completo.jpg`,
    alt: 'Carne de sol com salada, farofa e feijao fradinho',
    span: '',
  },
  {
    src: `${base}photos/interior.jpg`,
    alt: 'Salao principal amplo do restaurante',
    span: '',
  },
  {
    src: `${base}photos/mesa-completa.jpg`,
    alt: 'Mesa completa com todos os acompanhamentos',
    span: 'col-span-2',
  },
  {
    src: `${base}photos/galinha-caipira.jpg`,
    alt: 'Galinha caipira com mandioca e quiabo',
    span: '',
  },
  {
    src: `${base}photos/prato-nordestino.jpg`,
    alt: 'Prato nordestino completo',
    span: '',
  },
  {
    src: `${base}photos/customers.jpg`,
    alt: 'Clientes no salao do Zezinho Restaurante',
    span: '',
  },
  {
    src: `${base}photos/combo-delivery.jpg`,
    alt: 'Combo delivery do Zezinho Restaurante',
    span: '',
  },
  {
    src: `${base}photos/bolinhos.jpg`,
    alt: 'Bolinhos com cerveja gelada',
    span: 'col-span-2',
  },
  {
    src: `${base}photos/panelada.jpg`,
    alt: 'Panelada com carne e cerveja',
    span: '',
  },
  {
    src: `${base}photos/pudim.jpg`,
    alt: 'Pudim caseiro do Zezinho Restaurante',
    span: '',
  },
  {
    src: `${base}photos/caipirinha.jpg`,
    alt: 'Caipirinha de kiwi',
    span: '',
  },
  {
    src: `${base}photos/carne-braseiro.jpg`,
    alt: 'Carne no braseiro com bolinhos',
    span: '',
  },
  {
    src: `${base}photos/carne-feijao.jpg`,
    alt: 'Carne com feijao fradinho',
    span: '',
  },
]

export default function Gallery() {
  const [lightbox, setLightbox] = useState<string | null>(null)
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="galeria" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-brand-800 to-brand-900" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />

      <div ref={ref} className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <span className="inline-block text-sm font-semibold text-amber-400 tracking-widest uppercase mb-4">
            Galeria
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-brand-50 mb-4">
            Sabores do <span className="text-gradient">Sertao</span>
          </h2>
          <p className="text-lg text-brand-300 max-w-2xl mx-auto">
            Cada prato conta a historia de uma familia cearense que trouxe o melhor do Nordeste para Brasilia
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 auto-rows-[180px] sm:auto-rows-[220px]">
          {photos.map((photo, index) => (
            <div
              key={photo.src}
              className={`${photo.span} rounded-2xl overflow-hidden cursor-pointer group ${
                isVisible ? 'animate-scale-in' : 'opacity-0'
              }`}
              style={isVisible ? { animationDelay: `${0.1 + index * 0.08}s` } : undefined}
              onClick={() => setLightbox(photo.src)}
              role="button"
              tabIndex={0}
              aria-label={`Ver foto: ${photo.alt}`}
              onKeyDown={(e) => e.key === 'Enter' && setLightbox(photo.src)}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-brand-900/0 group-hover:bg-brand-900/20 transition-colors duration-500" />
            </div>
          ))}
        </div>
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-label="Visualizar foto"
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
            aria-label="Fechar"
          >
            <X size={32} />
          </button>
          <img
            src={lightbox}
            alt="Foto ampliada"
            className="max-w-full max-h-[90vh] rounded-lg object-contain"
            style={{ animation: 'scaleIn 0.3s ease-out both' }}
          />
        </div>
      )}
    </section>
  )
}

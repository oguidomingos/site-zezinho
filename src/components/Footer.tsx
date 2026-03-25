import { MapPin, Phone, Clock } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative bg-brand-900 border-t border-brand-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 mb-12">
          <div>
            <h3 className="font-display text-xl font-bold text-amber-300 mb-4">
              Zezinho Restaurante
            </h3>
            <p className="text-sm text-brand-400 leading-relaxed mb-4">
              Desde 1986 servindo a melhor carne de sol de Brasilia.
              Gastronomia nordestina de interior com a tradicao do sertao cearense.
            </p>
            <a
              href="https://www.instagram.com/zezinhorestaurante"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-brand-400 hover:text-amber-300 transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              @zezinhorestaurante
            </a>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-brand-200 uppercase tracking-wider mb-4">
              Contato
            </h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-amber-500 shrink-0 mt-0.5" />
                <p className="text-sm text-brand-400">
                  CSA 01, Lote 11, Loja 01 - Taguatinga Sul
                  <br />
                  Brasilia - DF, 72015-015
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-amber-500 shrink-0" />
                <div>
                  <a
                    href="tel:+556133511767"
                    className="block text-sm text-brand-400 hover:text-amber-300 transition-colors"
                  >
                    (61) 3351-1767
                  </a>
                  <a
                    href="tel:+556135638157"
                    className="block text-sm text-brand-400 hover:text-amber-300 transition-colors"
                  >
                    (61) 3563-8157
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock size={16} className="text-amber-500 shrink-0" />
                <div>
                  <p className="text-sm text-brand-400">Seg-Qua, Dom: 11h - 16h</p>
                  <p className="text-sm text-brand-400">Qui-Sab: 11h - 22h</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-brand-200 uppercase tracking-wider mb-4">
              Links
            </h4>
            <nav className="space-y-2">
              {['Inicio', 'Sobre', 'Cardapio', 'Galeria', 'Avaliacoes', 'Localizacao'].map(
                (link) => (
                  <a
                    key={link}
                    href={`#${link.toLowerCase()}`}
                    className="block text-sm text-brand-400 hover:text-amber-300 transition-colors"
                  >
                    {link}
                  </a>
                )
              )}
            </nav>
          </div>
        </div>

        <div className="border-t border-brand-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-brand-600">
            2025 Zezinho Restaurante - Carne de Sol. Todos os direitos reservados.
          </p>
          <p className="text-xs text-brand-600">
            Desenvolvido por{' '}
            <span className="text-brand-400 font-medium">
              Trion Marketing
            </span>
          </p>
        </div>
      </div>
    </footer>
  )
}

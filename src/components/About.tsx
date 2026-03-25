import { Heart, Utensils, Users, Award } from 'lucide-react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const features = [
  {
    icon: Heart,
    title: 'Tradicao Nordestina',
    description: 'Receitas cearenses passadas de geracao em geracao, com o tempero autentico do sertao.',
  },
  {
    icon: Utensils,
    title: 'A La Carte',
    description: 'Cardapio nordestino de interior com carne no braseiro e acompanhamentos tradicionais.',
  },
  {
    icon: Users,
    title: '200 Lugares',
    description: 'Amplo salao com area externa, estacionamento, Wi-Fi e acessibilidade para toda a familia.',
  },
  {
    icon: Award,
    title: '7.500+ Avaliacoes',
    description: 'Nota 4.1 no Google com mais de 7.500 avaliacoes de clientes que aprovam nossa carne de sol.',
  },
]

export default function About() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="sobre" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-brand-900 via-brand-800 to-brand-900" />

      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />

      <div ref={ref} className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className={isVisible ? 'animate-slide-in-left' : 'opacity-0'}>
            <span className="inline-block text-sm font-semibold text-amber-400 tracking-widest uppercase mb-4">
              Nossa Historia
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-brand-50 mb-6 leading-tight">
              Do sertao cearense{' '}
              <span className="text-gradient">para Brasilia</span>
            </h2>
            <p className="text-lg text-brand-300 leading-relaxed mb-6">
              Em 1968, a familia de Jose Aerre Sobrinho, o Zezinho, deixou Boa Viagem, no Ceara,
              e chegou a Brasilia trazendo na bagagem as receitas e o tempero do sertao nordestino.
              Foi em 1986 que nasceu o Zezinho Restaurante, com a missao de servir a melhor carne de
              sol da capital federal.
            </p>
            <p className="text-lg text-brand-300 leading-relaxed">
              Ha mais de 35 anos, mantemos a tradicao da gastronomia nordestina de interior,
              com carne no braseiro, queijo coalho, farofa, feijao fradinho e todos os acompanhamentos
              que fazem da nossa mesa um verdadeiro banquete sertanejo. Cada prato carrega a historia
              e o carinho de uma familia que transformou saudade em sabor.
            </p>
          </div>

          <div className={`grid grid-cols-2 gap-4 ${isVisible ? 'animate-slide-in-right' : 'opacity-0'}`}>
            <div className="space-y-4">
              <div className="rounded-2xl overflow-hidden aspect-[3/4]">
                <img
                  src={`${import.meta.env.BASE_URL}photos/carne-sol-completo.jpg`}
                  alt="Carne de sol completa com acompanhamentos do Zezinho Restaurante"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
              <div className="rounded-2xl overflow-hidden aspect-square">
                <img
                  src={`${import.meta.env.BASE_URL}photos/interior.jpg`}
                  alt="Salao principal do Zezinho Restaurante"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="rounded-2xl overflow-hidden aspect-square">
                <img
                  src={`${import.meta.env.BASE_URL}photos/prato-nordestino.jpg`}
                  alt="Prato nordestino completo do Zezinho Restaurante"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
              <div className="rounded-2xl overflow-hidden aspect-[3/4]">
                <img
                  src={`${import.meta.env.BASE_URL}photos/customers.jpg`}
                  alt="Clientes no salao do Zezinho Restaurante"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.title}
                className={`glass rounded-2xl p-6 text-center hover:border-amber-500/30 transition-all duration-500 hover:-translate-y-1 ${
                  isVisible
                    ? `animate-fade-in-up`
                    : 'opacity-0'
                }`}
                style={isVisible ? { animationDelay: `${0.6 + index * 0.15}s` } : undefined}
              >
                <div className="mx-auto mb-4 w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center">
                  <Icon size={24} className="text-amber-400" />
                </div>
                <h3 className="font-display text-base font-semibold text-brand-100 mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-brand-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

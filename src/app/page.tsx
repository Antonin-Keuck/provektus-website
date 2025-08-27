import Container from '@/components/ui/Container';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Link from 'next/link';
import { services } from '@/data/services';
import { metrics } from '@/data/metrics';
import { faqs } from '@/data/faq';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-primary-50 to-white">
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 25% 25%, #5347d0 2px, transparent 2px)`,
              backgroundSize: '50px 50px',
            }}
          />
        </div>

        <Container className="relative z-10 text-center">
          <div className="max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-8">
              <span className="w-2 h-2 bg-primary-500 rounded-full mr-2"></span>
              Partenaire produit & IT des PME/startups
            </div>

            {/* Main Title */}
            <h1 className="font-heading font-bold text-4xl md:text-6xl lg:text-7xl text-gray-900 mb-6 leading-tight">
              Des outils sur-mesure qui{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-primary-600">
                font gagner du temps
              </span>{' '}
              et réduisent vos coûts
            </h1>

            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed max-w-3xl mx-auto">
              Nous accompagnons PME & startups de l'idée au déploiement : audit,
              conception, développement web/mobile, design et identité — pour
              des systèmes plus efficaces, plus vite.
            </p>

            {/* Benefits */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {[
                'Automatisez vos flux',
                'Intégrez ERP/CRM sans friction',
                'Accélérez la mise en production',
                "Améliorez l'expérience utilisateur",
                'Réduisez la charge opérationnelle',
              ].map((benefit, index) => (
                <div
                  key={benefit}
                  className="flex items-center px-4 py-2 bg-white rounded-full shadow-soft text-gray-700 text-sm font-medium"
                >
                  <span className="w-2 h-2 bg-primary-500 rounded-full mr-2"></span>
                  {benefit}
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Link href="/contact">
                <Button size="lg" className="text-lg px-8 py-4">
                  Parler à un expert
                </Button>
              </Link>
              <Link href="/cas-clients">
                <Button
                  variant="outline"
                  size="lg"
                  className="text-lg px-8 py-4"
                >
                  Voir nos cas clients
                </Button>
              </Link>
            </div>

            {/* Proof Points */}
            <div className="flex flex-col sm:flex-row justify-center items-center gap-8 text-center">
              {[
                { value: '50+', label: 'Projets livrés' },
                { value: '4.9/5', label: 'Avis clients' },
                { value: '< 4 semaines', label: 'Pour un MVP' },
              ].map((item, index) => (
                <div key={item.label} className="flex flex-col items-center">
                  <div className="text-2xl md:text-3xl font-heading font-bold text-primary-500 mb-1">
                    {item.value}
                  </div>
                  <div className="text-gray-600 text-sm md:text-base">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <Container>
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-gray-900 mb-6">
              Nos services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              De la conception à la maintenance, nous vous accompagnons à chaque
              étape de votre projet digital avec expertise et méthodologie.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={service.id} className="h-full flex flex-col">
                <div className="flex items-center mb-4">
                  <div className="text-3xl mr-4">{service.icon}</div>
                  <h3 className="font-heading font-semibold text-xl text-gray-900">
                    {service.title}
                  </h3>
                </div>

                <p className="text-gray-600 mb-6 flex-grow">
                  {service.description}
                </p>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">
                    Bénéfices :
                  </h4>
                  <ul className="space-y-2">
                    {service.benefits
                      .slice(0, 3)
                      .map((benefit, benefitIndex) => (
                        <li key={benefitIndex} className="flex items-start">
                          <span className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          <span className="text-sm text-gray-600">
                            {benefit}
                          </span>
                        </li>
                      ))}
                  </ul>
                </div>

                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center text-primary-500 hover:text-primary-600 font-medium transition-colors"
                >
                  En savoir plus
                  <svg
                    className="w-4 h-4 ml-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </Link>
              </Card>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link href="/services">
              <Button size="lg">Découvrir tous nos services</Button>
            </Link>
          </div>
        </Container>
      </section>

      {/* Metrics Section */}
      <section className="py-20 bg-primary-500 text-white">
        <Container>
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-4xl md:text-5xl mb-6">
              Nos résultats parlent d'eux-mêmes
            </h2>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto">
              Des chiffres qui démontrent notre expertise et l'impact de nos
              solutions sur la performance de nos clients.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {metrics.map((metric, index) => (
              <div key={metric.id} className="text-center">
                <div className="mb-4">
                  <div className="text-3xl md:text-4xl font-heading font-bold mb-2">
                    {metric.prefix || ''}
                    {metric.value}
                    {metric.suffix || ''}
                  </div>
                  <div className="text-primary-100 text-sm md:text-base font-medium">
                    {metric.label}
                  </div>
                </div>
                {metric.description && (
                  <p className="text-primary-200 text-xs md:text-sm leading-relaxed">
                    {metric.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <Container>
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-gray-900 mb-6">
              Questions fréquentes
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Retrouvez les réponses aux questions les plus courantes sur nos
              services, notre méthodologie et notre accompagnement.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-4">
              {faqs.slice(0, 5).map((faq, index) => (
                <div
                  key={faq.id}
                  className="bg-gray-50 rounded-2xl overflow-hidden"
                >
                  <div className="px-6 py-6">
                    <h3 className="font-heading font-semibold text-lg text-gray-900 mb-3">
                      {faq.question}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mt-16">
            <p className="text-gray-600 mb-6">
              Vous ne trouvez pas la réponse à votre question ?
            </p>
            <Link href="/contact">
              <Button size="lg">Contactez-nous</Button>
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}

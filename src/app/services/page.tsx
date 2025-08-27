import { Metadata } from 'next';
import Link from 'next/link';
import Card from '@/components/ui/Card';
import Container from '@/components/ui/Container';
import { services } from '@/data/services';

export const metadata: Metadata = {
  title: 'Nos Services',
  description:
    'Découvrez nos services complets : chefferie de projet, développement full-stack et mobile, UI/UX design, identité visuelle et audit & optimisation.',
  openGraph: {
    title: 'Nos Services | Provektus',
    description:
      'Découvrez nos services complets : chefferie de projet, développement full-stack et mobile, UI/UX design, identité visuelle et audit & optimisation.',
  },
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-primary-50 to-white">
        <Container>
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="font-heading font-bold text-4xl md:text-6xl text-gray-900 mb-6">
              Nos services
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 leading-relaxed">
              De la conception à la maintenance, nous vous accompagnons à chaque
              étape de votre projet digital avec expertise et méthodologie.
            </p>
          </div>
        </Container>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={service.id}>
                <Card className="h-full flex flex-col">
                  <div className="flex items-center mb-6">
                    <div className="text-4xl mr-4">{service.icon}</div>
                    <h2 className="font-heading font-semibold text-2xl text-gray-900">
                      {service.title}
                    </h2>
                  </div>

                  <p className="text-gray-600 mb-6 flex-grow">
                    {service.description}
                  </p>

                  <div className="mb-6">
                    <h3 className="font-semibold text-gray-900 mb-4">
                      Bénéfices :
                    </h3>
                    <ul className="space-y-3">
                      {service.benefits.map((benefit, benefitIndex) => (
                        <li key={benefitIndex} className="flex items-start">
                          <span className="w-2 h-2 bg-primary-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          <span className="text-gray-600">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center px-6 py-3 bg-primary-500 text-white font-medium rounded-2xl hover:bg-primary-600 transition-colors shadow-soft hover:shadow-medium"
                    >
                      En savoir plus
                      <svg
                        className="w-5 h-5 ml-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </svg>
                    </Link>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-gray-900 mb-6">
              Prêt à démarrer votre projet ?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Contactez-nous pour discuter de vos besoins et obtenir un devis
              personnalisé.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center px-8 py-4 bg-primary-500 text-white font-medium rounded-2xl hover:bg-primary-600 transition-colors shadow-soft hover:shadow-medium"
              >
                Parler à un expert
              </Link>
              <Link
                href="/cas-clients"
                className="inline-flex items-center px-8 py-4 border-2 border-primary-500 text-primary-500 font-medium rounded-2xl hover:bg-primary-50 transition-colors"
              >
                Voir nos réalisations
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

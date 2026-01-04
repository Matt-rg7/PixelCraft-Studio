import React from 'react';
import { Brush, Monitor, Megaphone, Package, ArrowUpRight } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import { useLanguage } from '@/context/LanguageContext';

const Services: React.FC = () => {
  const { t } = useLanguage();

  const services = [
    {
      title: t.services.items[0].title,
      description: t.services.items[0].description,
      icon: <Brush className="w-8 h-8" />,
      features: t.services.items[0].features,
      color: "from-pink-500 to-rose-500"
    },
    {
      title: t.services.items[1].title,
      description: t.services.items[1].description,
      icon: <Monitor className="w-8 h-8" />,
      features: t.services.items[1].features,
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: t.services.items[2].title,
      description: t.services.items[2].description,
      icon: <Megaphone className="w-8 h-8" />,
      features: t.services.items[2].features,
      color: "from-violet-500 to-purple-500"
    },
    {
      title: t.services.items[3].title,
      description: t.services.items[3].description,
      icon: <Package className="w-8 h-8" />,
      features: t.services.items[3].features,
      color: "from-amber-500 to-orange-500"
    }
  ];

  return (
    <section id="servicios" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -right-64 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-1/4 -left-64 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-50" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20">
          <span className="text-primary-600 font-semibold tracking-wider uppercase text-sm mb-4 block">{t.services.badge}</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {t.services.title} <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-indigo-600">{t.services.titleHighlight}</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            {t.services.description}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
          {services.map((service, index) => (
            <ScrollReveal
              key={index}
              style={{ ['--sr-delay' as any]: `${index * 100}ms` }}
            >
              <div className="group relative bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 overflow-hidden">
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${service.color} opacity-10 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-150`} />
                
                <div className="relative z-10">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center text-white mb-6 shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                    {service.icon}
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    {service.title}
                    <ArrowUpRight className="w-5 h-5 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0" />
                  </h3>
                  
                  <p className="text-gray-600 mb-8 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <ul className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-gray-600 text-sm font-medium">
                        <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.color} mr-3`} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

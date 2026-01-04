import React from 'react';
import ScrollReveal from '@/components/ScrollReveal';
import { useLanguage } from '@/context/LanguageContext';
import AnimatedCounter from './AnimatedCounter';

const About: React.FC = () => {
  const { t } = useLanguage();

  const team = [
    {
      name: t.about.team.members[0].name,
      role: t.about.team.members[0].role,
      description: t.about.team.members[0].description,
      imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=400"
    },
    {
      name: t.about.team.members[1].name,
      role: t.about.team.members[1].role,
      description: t.about.team.members[1].description,
      imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400&h=400"
    },
    {
      name: t.about.team.members[2].name,
      role: t.about.team.members[2].role,
      description: t.about.team.members[2].description,
      imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400&h=400"
    }
  ];

  return (
    <section id="informacion" className="py-24 bg-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute right-0 top-0 w-1/3 h-full bg-slate-50 skew-x-12 transform origin-top-right z-0" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <ScrollReveal>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl opacity-20 blur-lg transform -rotate-2"></div>
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200"
                alt="Estudio creativo PixelCraft"
                className="relative rounded-2xl shadow-2xl w-full object-cover h-[500px]"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl max-w-xs hidden md:block">
                <p className="text-4xl font-bold text-blue-600 mb-1">
                  <AnimatedCounter end={5} suffix="+" />
                </p>
                <p className="text-gray-600 font-medium">{t.about.years}</p>
              </div>
            </div>
          </ScrollReveal>

          <div>
            <span className="text-blue-600 font-semibold tracking-wider uppercase text-sm mb-4 block">{t.about.badge}</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              {t.about.title} <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">{t.about.titleHighlight}</span>
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              {t.about.description1}
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              {t.about.description2}
            </p>
            
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-2xl font-bold text-gray-900 mb-2">
                  <AnimatedCounter end={200} suffix="+" />
                </h4>
                <p className="text-gray-600">{t.about.stats.projects}</p>
              </div>
              <div>
                <h4 className="text-2xl font-bold text-gray-900 mb-2">
                  <AnimatedCounter end={98} suffix="%" />
                </h4>
                <p className="text-gray-600">{t.about.stats.clients}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mb-16">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">{t.about.team.title}</h3>
          <p className="text-gray-600 max-w-2xl mx-auto">{t.about.team.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <ScrollReveal key={index} style={{ ['--sr-delay' as any]: `${index * 100}ms` }}>
              <div className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="aspect-w-1 aspect-h-1 overflow-hidden">
                  <img
                    src={member.imageUrl}
                    alt={member.name}
                    loading="lazy"
                    className="w-full h-80 object-cover object-center transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <p className="text-white text-sm font-medium transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      {member.description}
                    </p>
                  </div>
                </div>
                <div className="p-6 relative bg-white">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-blue-600 font-medium text-sm">{member.role}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;

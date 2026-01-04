import React from 'react';
import Logo from './Logo';
import { ArrowRight, MousePointer2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const Hero: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-900">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-primary-500/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-indigo-500/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl animate-float-delayed" />
      </div>

      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
      
      <div className="relative container mx-auto px-4 text-center z-10">
        <div className="max-w-5xl mx-auto desktop-fade-in-up">
          <div className="mb-12 relative">
            <div className="absolute left-1/2 -translate-x-1/2 -top-24 w-64 h-64 bg-primary-500/20 blur-[100px] rounded-full pointer-events-none" />
            <Logo size="large" className="mx-auto mb-8 mt-16 animate-float relative z-10" />
            
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-8 animate-fade-in-up">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-sm text-gray-300 font-medium">{t.hero.badge}</span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-8 tracking-tight leading-tight">
              {t.hero.title} <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">{t.hero.titleHighlight}</span><br />
              {t.hero.titleEnd}
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
              {t.hero.description}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center pb-24">
            <a href="#servicios" className="group relative px-8 py-4 bg-primary-600 text-white rounded-xl font-semibold overflow-hidden transition-all hover:scale-105 hover:shadow-2xl hover:shadow-primary-500/20">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-indigo-600 transition-transform group-hover:scale-110" />
              <span className="relative flex items-center gap-2">
                {t.hero.ctaServices}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </a>
            <a href="#contacto" className="group px-8 py-4 bg-white/5 text-white border border-white/10 rounded-xl font-semibold backdrop-blur-sm hover:bg-white/10 transition-all hover:scale-105">
              <span className="flex items-center gap-2">
                {t.hero.ctaTalk}
                <MousePointer2 className="w-5 h-5 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
              </span>
            </a>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 animate-bounce hidden md:block text-white/50 z-20">
        <div className="w-6 h-10 border-2 border-current rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-current rounded-full animate-scroll-down" />
        </div>
      </div>
    </section>
  );
};

export default Hero;

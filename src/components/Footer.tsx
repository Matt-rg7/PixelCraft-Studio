import React from 'react';
import Logo from './Logo';
import { Instagram, Linkedin, MessageCircle, Youtube, Heart } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();

  return (
    <footer className="bg-slate-950 text-white pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <Logo size="small" light />
              <span className="font-bold text-xl">PixelCraft</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              {t.footer.description}
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><MessageCircle size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Youtube size={20} /></a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-6">{t.footer.services.title}</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              {t.footer.services.items.map((item, index) => (
                <li key={index}><a href="#" className="hover:text-blue-400 transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">{t.footer.company.title}</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              {t.footer.company.items.map((item, index) => (
                <li key={index}><a href="#" className="hover:text-blue-400 transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">{t.footer.newsletter.title}</h4>
            <p className="text-sm text-gray-400 mb-4">{t.footer.newsletter.description}</p>
            <form className="space-y-3">
              <input 
                type="email" 
                placeholder={t.footer.newsletter.placeholder} 
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-blue-500 text-sm transition-colors"
              />
              <button className="w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold text-sm transition-colors">
                {t.footer.newsletter.button}
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {currentYear} PixelCraft Studio. {t.footer.rights}
          </p>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>{t.footer.madeWith}</span>
            <Heart size={16} className="text-red-500 fill-red-500" />
            <span>{t.footer.inMetaverse}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

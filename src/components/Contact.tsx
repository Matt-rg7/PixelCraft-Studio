import React from 'react';
import { Instagram, Linkedin, MessageCircle, Youtube, Mail, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const Contact: React.FC = () => {
  const { t } = useLanguage();

  const socialLinks = [
    {
      name: t.contact.social[0].name,
      icon: <Instagram className="w-8 h-8" />,
      url: "https://instagram.com/pixelcraftstudio",
      description: t.contact.social[0].description,
      action: t.contact.social[0].action,
      color: "hover:text-pink-600 hover:bg-pink-50"
    },
    {
      name: t.contact.social[1].name,
      icon: <Linkedin className="w-8 h-8" />,
      url: "https://linkedin.com/company/pixelcraftstudio",
      description: t.contact.social[1].description,
      action: t.contact.social[1].action,
      color: "hover:text-blue-700 hover:bg-blue-50"
    },
    {
      name: t.contact.social[2].name,
      icon: <MessageCircle className="w-8 h-8" />,
      url: "https://discord.gg/pixelcraftstudio",
      description: t.contact.social[2].description,
      action: t.contact.social[2].action,
      color: "hover:text-indigo-600 hover:bg-indigo-50"
    },
    {
      name: t.contact.social[3].name,
      icon: <Youtube className="w-8 h-8" />,
      url: "https://www.youtube.com/@pixelcraft_studios.official",
      description: t.contact.social[3].description,
      action: t.contact.social[3].action,
      color: "hover:text-red-600 hover:bg-red-50"
    }
  ];

  return (
    <section id="contacto" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Abstract Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              {t.contact.title} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">{t.contact.titleHighlight}</span>
            </h2>
            <p className="text-xl text-gray-300 mb-12 leading-relaxed max-w-lg">
              {t.contact.description}
            </p>

            <div className="space-y-6">
              <a href="mailto:hola@pixelcraft.studio" className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group">
                <div className="w-12 h-12 rounded-full bg-blue-600/20 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">{t.contact.email.label}</p>
                  <p className="text-lg font-semibold text-white">hola@pixelcraft.studio</p>
                </div>
              </a>
              
              <div className="p-8 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 shadow-2xl relative overflow-hidden group cursor-pointer hover:shadow-blue-500/20 transition-all">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <MessageCircle size={100} />
                </div>
                <h3 className="text-2xl font-bold mb-2">{t.contact.call.title}</h3>
                <p className="text-blue-100 mb-6">{t.contact.call.description}</p>
                <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-bold hover:bg-blue-50 transition-colors flex items-center gap-2">
                  {t.contact.call.button} <ArrowRight size={20} />
                </button>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 group ${social.color.replace('hover:text-', 'group-hover:text-').replace('hover:bg-', 'group-hover:bg-')}`}
              >
                <div className="mb-4 text-gray-400 transition-colors group-hover:text-current">
                  {social.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{social.name}</h3>
                <p className="text-sm text-gray-400 mb-4">{social.description}</p>
                <div className="flex items-center gap-2 text-sm font-semibold text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-[-10px] group-hover:translate-x-0">
                  {social.action} <ArrowRight size={16} />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

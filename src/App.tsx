import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Star, Clock, ChevronRight, CheckCircle2, Shield } from 'lucide-react';

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

export default function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-sage-50 font-sans text-sage-900 overflow-x-hidden">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="text-2xl font-heading font-bold text-sage-800 tracking-tight">
            ARINI <span className="text-nude-500 font-light">Podologia e Estética</span>
          </div>
          <a href="https://wa.me/5511952681111" target="_blank" rel="noreferrer" className="hidden md:flex items-center gap-2 bg-sage-600 hover:bg-sage-700 text-white px-6 py-2.5 rounded-full transition-all text-sm font-medium shadow-lg shadow-sage-900/20">
            <Phone size={16} />
            Agendar Agora
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/img_1.jpg" 
            alt="Interior da Clínica Arini" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-sage-900/90 via-sage-900/70 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10 flex flex-col items-start text-left">
          <motion.div 
            initial="hidden" 
            animate="visible" 
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white mb-8">
              <Star className="text-yellow-400 fill-yellow-400" size={16} />
              <span className="text-sm font-medium tracking-wide">Avaliação 4.9 • 336 Clientes Satisfeitos em Diadema</span>
            </motion.div>
            
            <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl font-heading font-bold text-white leading-[1.1] mb-6">
              A Referência em <br/>
              <span className="text-nude-300">Podologia e Estética</span> <br/>
              no Centro de Diadema
            </motion.h1>
            
            <motion.p variants={fadeIn} className="text-lg md:text-xl text-sage-50 mb-10 max-w-2xl font-light leading-relaxed">
              Tratamentos exclusivos de alto padrão para sua saúde e bem-estar. Descubra o conforto e a excelência que você merece na Arini.
            </motion.p>
            
            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4">
              <a href="https://wa.me/5511952681111" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 bg-nude-400 hover:bg-nude-500 text-white px-8 py-4 rounded-full transition-all text-lg font-medium shadow-xl shadow-nude-500/30">
                Agendar Minha Avaliação
                <ChevronRight size={20} />
              </a>
              <a href="#sobre" className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full transition-all text-lg font-medium">
                Conhecer a Clínica
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats/Badges */}
      <section className="bg-white py-12 border-b border-sage-100">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: MapPin, text: "Centro, Diadema", sub: "Av. São José, 54" },
              { icon: Star, text: "4.9/5 Estrelas", sub: "336 Avaliações no Google" },
              { icon: Shield, text: "Biossegurança", sub: "Esterilização Rigorosa" },
              { icon: Clock, text: "Atendimento Vip", sub: "Com hora marcada" }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center gap-3">
                <div className="w-12 h-12 bg-sage-50 rounded-full flex items-center justify-center text-sage-600 mb-2">
                  <item.icon size={24} />
                </div>
                <h4 className="font-heading font-semibold text-sage-800">{item.text}</h4>
                <p className="text-sm text-sage-500">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sobre Nós */}
      <section id="sobre" className="py-24 bg-sage-50">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full lg:w-1/2"
            >
              <div className="relative">
                <img 
                  src="https://image.pollinations.ai/prompt/luxurious%20aesthetic%20clinic%20reception%208k%20photorealistic%20warm%20tones?width=800&height=1000&nologo=true" 
                  alt="Clínica Arini" 
                  className="rounded-[2rem] shadow-2xl"
                />
                <div className="absolute -bottom-10 -right-10 bg-white p-8 rounded-3xl shadow-xl max-w-xs hidden md:block">
                  <div className="text-4xl font-heading font-bold text-sage-600 mb-2">10+</div>
                  <div className="text-sage-800 font-medium">Anos de experiência cuidando da saúde e estética.</div>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full lg:w-1/2"
            >
              <h2 className="text-sm font-bold tracking-widest text-nude-500 uppercase mb-4">Sobre a Arini</h2>
              <h3 className="text-4xl md:text-5xl font-heading font-bold text-sage-900 mb-6 leading-tight">
                Saúde, Estética e Bem-Estar no coração de Diadema
              </h3>
              <p className="text-lg text-sage-600 mb-6 leading-relaxed">
                Localizada estrategicamente no Centro de Diadema (próximo à Marabraz e Marisa), a <strong>Arini Podologia e Estética</strong> nasceu com o propósito de oferecer um atendimento de elite para a saúde dos seus pés e cuidado com o seu corpo.
              </p>
              <p className="text-lg text-sage-600 mb-10 leading-relaxed">
                Nossos profissionais são altamente capacitados e utilizamos equipamentos de última geração com protocolos rigorosos de biossegurança. O seu conforto e resultado são a nossa prioridade absoluta.
              </p>
              
              <ul className="space-y-4 mb-10">
                {[
                  "Avaliação minuciosa e personalizada.",
                  "Ambiente climatizado e relaxante.",
                  "Materiais 100% descartáveis e esterilizados."
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sage-800 font-medium">
                    <CheckCircle2 className="text-nude-400" size={24} />
                    {item}
                  </li>
                ))}
              </ul>
              
              <a href="https://wa.me/5511952681111" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-sage-900 hover:bg-sage-800 text-white px-8 py-4 rounded-full transition-all text-lg font-medium shadow-lg">
                Falar com a Especialista
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-sm font-bold tracking-widest text-nude-500 uppercase mb-4">Nossa Expertise</h2>
            <h3 className="text-4xl md:text-5xl font-heading font-bold text-sage-900 mb-6">
              Tratamentos Premium
            </h3>
            <p className="text-lg text-sage-600">
              Soluções completas e especializadas para garantir a saúde dos seus pés e realçar a sua beleza natural.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                title: "Podologia Clínica Avançada",
                desc: "Tratamento especializado de calosidades, unhas encravadas, micoses e saúde preventiva dos pés.",
                img: "https://image.pollinations.ai/prompt/professional%20podiatry%20foot%20care%20spa%20treatment%20macro%20clean%208k?width=800&height=1000&nologo=true"
              },
              {
                title: "Estética Facial e Corporal",
                desc: "Protocolos exclusivos de rejuvenescimento, limpeza de pele, massagens modeladoras e relaxantes.",
                img: "https://image.pollinations.ai/prompt/luxurious%20facial%20aesthetics%20massage%20spa%20treatment%20warm%20lighting%208k?width=800&height=1000&nologo=true"
              },
              {
                title: "Reflexologia e SPA dos Pés",
                desc: "Massagem terapêutica que alivia tensões, melhora a circulação e proporciona relaxamento profundo.",
                img: "https://image.pollinations.ai/prompt/relaxing%20foot%20massage%20spa%20environment%20candles%20towels%208k?width=800&height=1000&nologo=true"
              }
            ].map((srv, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="group rounded-[2rem] overflow-hidden bg-sage-50 border border-sage-100 hover:shadow-2xl transition-all duration-500"
              >
                <div className="relative h-80 overflow-hidden">
                  <img src={srv.img} alt={srv.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-sage-900/80 to-transparent"></div>
                  <h4 className="absolute bottom-6 left-6 text-2xl font-heading font-bold text-white pr-6">{srv.title}</h4>
                </div>
                <div className="p-8">
                  <p className="text-sage-600 mb-6 leading-relaxed">{srv.desc}</p>
                  <a href="https://wa.me/5511952681111" target="_blank" rel="noreferrer" className="inline-flex items-center font-bold text-nude-500 hover:text-nude-600 transition-colors">
                    Saber mais <ChevronRight size={20} className="ml-1" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Diferencial VIP */}
      <section className="relative py-32 flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://image.pollinations.ai/prompt/premium%20aesthetics%20clinic%20modern%20luxury%20interior%20design%20massage%20bed%208k?width=1920&height=1080&nologo=true" 
            alt="Experiência VIP Arini" 
            className="w-full h-full object-cover fixed-bg"
          />
          <div className="absolute inset-0 bg-sage-900/80 backdrop-blur-sm"></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto bg-white/10 backdrop-blur-xl border border-white/20 p-12 md:p-16 rounded-[3rem] text-center shadow-2xl"
          >
            <Shield className="text-nude-400 mx-auto mb-6" size={48} />
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6 leading-tight">
              O Protocolo Exclusivo Arini
            </h2>
            <p className="text-xl text-sage-100 mb-10 font-light leading-relaxed">
              Não somos apenas uma clínica. Oferecemos uma experiência completa de cuidado em Diadema. O <strong>Protocolo Arini</strong> une avaliação podológica detalhada com terapias de relaxamento, em uma sala VIP preparada com aromaterapia e cromoterapia exclusivamente para o seu atendimento.
            </p>
            <a href="https://wa.me/5511952681111" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-white text-sage-900 px-10 py-4 rounded-full transition-all text-lg font-bold hover:scale-105">
              Reservar Minha Sessão VIP
            </a>
          </motion.div>
        </div>
      </section>

      {/* Depoimentos */}
      <section className="py-24 bg-sage-50">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-sm font-bold tracking-widest text-nude-500 uppercase mb-4">Experiências Reais</h2>
            <h3 className="text-4xl md:text-5xl font-heading font-bold text-sage-900 mb-6">
              O que nossos clientes dizem
            </h3>
            <div className="flex items-center justify-center gap-2 mb-4">
              {[1,2,3,4,5].map(i => <Star key={i} className="text-yellow-400 fill-yellow-400" size={24} />)}
            </div>
            <p className="text-lg text-sage-600 font-medium">
              Nota 4.9 baseada em 336 avaliações reais.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Maria Silva", text: "Profissionais excelentes! A clínica é linda e super limpa. Meu tratamento de podologia resolveu um problema que eu tinha há anos. Recomendo de olhos fechados em Diadema." },
              { name: "Carlos Ferreira", text: "Atendimento nota 1000. Fui muito bem recebido, a sala é extremamente confortável. Vale cada centavo pela qualidade e atenção aos detalhes." },
              { name: "Ana Paula", text: "Fiz uma limpeza de pele e saí renovada. A Arini realmente tem um padrão de qualidade diferenciado. O ambiente passa muita paz e profissionalismo." }
            ].map((dep, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="bg-white p-10 rounded-[2rem] shadow-lg shadow-sage-200/50 relative"
              >
                <div className="absolute top-10 right-10 text-sage-200">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/></svg>
                </div>
                <div className="flex items-center gap-1 mb-6">
                  {[1,2,3,4,5].map(star => <Star key={star} className="text-yellow-400 fill-yellow-400" size={16} />)}
                </div>
                <p className="text-sage-700 leading-relaxed mb-8 italic">"{dep.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-nude-200 rounded-full flex items-center justify-center text-sage-800 font-bold font-heading">
                    {dep.name.charAt(0)}
                  </div>
                  <div>
                    <h5 className="font-bold text-sage-900">{dep.name}</h5>
                    <p className="text-sm text-sage-500">Cliente Verificado</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer / Location */}
      <footer className="bg-sage-900 text-sage-50 pt-24 pb-12">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-16">
            <div>
              <div className="text-3xl font-heading font-bold text-white tracking-tight mb-8">
                ARINI <span className="text-nude-400 font-light">Podologia e Estética</span>
              </div>
              <p className="text-sage-300 mb-8 max-w-md leading-relaxed">
                A sua clínica de referência em Diadema. Elevando o padrão de cuidados com a saúde dos seus pés e a sua estética.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="text-nude-400 shrink-0 mt-1" />
                  <div>
                    <h5 className="font-bold text-white mb-1">Localização Privilegiada</h5>
                    <p className="text-sage-300">Av. São José, 54 - Sala 01<br/>Centro, Diadema - SP, 09910-380<br/><span className="text-sm italic">Em cima das lojas Marabraz, próximo às lojas Marisa</span></p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Phone className="text-nude-400 shrink-0 mt-1" />
                  <div>
                    <h5 className="font-bold text-white mb-1">Contato Rápido</h5>
                    <p className="text-sage-300">(11) 95268-1111</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white/5 p-2 rounded-3xl border border-white/10 backdrop-blur-sm">
              <iframe 
                className="w-full h-[400px] rounded-2xl shadow-xl border-0 grayscale hover:grayscale-0 transition-all duration-700" 
                loading="lazy" 
                allowFullScreen 
                src="https://maps.google.com/maps?q=-23.686333,-46.626003&z=15&output=embed"
              ></iframe>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sage-400 text-sm">
              © {new Date().getFullYear()} Arini Podologia e Estética. Todos os direitos reservados.
            </p>
            <a href="https://wa.me/5511952681111" target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-full transition-all text-sm font-bold shadow-lg shadow-green-500/20">
              <Phone size={18} />
              Agendar via WhatsApp
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

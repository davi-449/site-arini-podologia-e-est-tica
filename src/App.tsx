import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MapPin, 
  Phone, 
  Star, 
  CheckCircle2, 
  Sparkles, 
  Flower2, 
  Activity, 
  Clock, 
  ChevronRight,
  Menu,
  X,
  MessageCircle,
  ShieldCheck,
  Award
} from 'lucide-react';

const WHATSAPP_NUMBER = "5511952681111";
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Olá! Gostaria de agendar uma avaliação na Arini Podologia e Estética.")}`;

// Animation variants
const fadeUp = {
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

const imageParams = "&width=1200&height=800&nologo=true";
const squareImageParams = "&width=800&height=800&nologo=true";

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative overflow-x-hidden min-h-screen">
      {/* --- NAVBAR --- */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-panel py-3' : 'bg-transparent py-5'}`}>
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Flower2 className="w-8 h-8 text-gold" />
            <span className="font-display font-bold text-2xl tracking-tight text-graphite">Arini<span className="text-gold">.</span></span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#sobre" className="text-sm font-medium hover:text-gold transition-colors">Sobre Nós</a>
            <a href="#servicos" className="text-sm font-medium hover:text-gold transition-colors">Tratamentos</a>
            <a href="#spa" className="text-sm font-medium hover:text-gold transition-colors">Spa Exclusivo</a>
            <a href="#depoimentos" className="text-sm font-medium hover:text-gold transition-colors">Depoimentos</a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" 
               className="bg-graphite text-white px-6 py-2.5 rounded-full text-sm font-medium flex items-center gap-2 hover:bg-gold transition-colors shadow-lg hover:shadow-gold/20">
              <MessageCircle className="w-4 h-4" />
              Agendar Avaliação
            </a>
          </div>

          <button className="md:hidden text-graphite" onClick={() => setIsMobileMenuOpen(true)}>
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-cream/95 backdrop-blur-xl flex flex-col p-8 md:hidden"
          >
            <div className="flex justify-between items-center mb-12">
              <span className="font-display font-bold text-2xl tracking-tight text-graphite">Arini<span className="text-gold">.</span></span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-graphite bg-white/50 p-2 rounded-full">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="flex flex-col gap-6 text-xl font-display">
              <a href="#sobre" onClick={() => setIsMobileMenuOpen(false)} className="border-b border-graphite/10 pb-4">Sobre Nós</a>
              <a href="#servicos" onClick={() => setIsMobileMenuOpen(false)} className="border-b border-graphite/10 pb-4">Tratamentos</a>
              <a href="#spa" onClick={() => setIsMobileMenuOpen(false)} className="border-b border-graphite/10 pb-4">Spa Exclusivo</a>
              <a href="#depoimentos" onClick={() => setIsMobileMenuOpen(false)} className="border-b border-graphite/10 pb-4">Depoimentos</a>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="mt-8 bg-gold text-white text-center py-4 rounded-2xl font-medium shadow-xl shadow-gold/20 flex items-center justify-center gap-2">
                <MessageCircle className="w-5 h-5" /> Falar no WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- HERO SECTION --- */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-hero-gradient z-10"></div>
          <img 
            src={`https://image.pollinations.ai/prompt/luxurious%20spa%20podiatry%20clinic%20bright%20warm%20lighting%20elegant%20interior%20photorealistic%208k${imageParams}`}
            alt="Interior da Clínica Arini"
            className="w-full h-full object-cover object-center"
          />
        </div>

        <div className="container mx-auto px-6 md:px-12 relative z-20">
          <div className="max-w-3xl">
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="space-y-8"
            >
              <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full shadow-sm border border-white/40">
                <div className="flex text-gold">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-graphite/80">
                  Avaliação 4.9 (336 Clientes Satisfeitos)
                </span>
              </motion.div>
              
              <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight">
                A Referência em Podologia e Estética em <span className="text-gold italic">Diadema</span>.
              </motion.h1>
              
              <motion.p variants={fadeUp} className="text-lg md:text-xl text-graphite/80 max-w-xl leading-relaxed">
                Descubra o equilíbrio perfeito entre saúde, beleza e bem-estar no coração do Centro de Diadema. Tratamentos premium com tecnologia e higiene impecável.
              </motion.p>
              
              <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 pt-4">
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer"
                   className="bg-gold hover:bg-gold-dark text-white px-8 py-4 rounded-full font-semibold text-lg transition-all shadow-[0_0_40px_-10px_rgba(212,175,55,0.5)] hover:shadow-[0_0_60px_-15px_rgba(212,175,55,0.7)] flex items-center justify-center gap-3 group">
                  <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  Agendar minha Avaliação
                </a>
                <a href="#servicos" 
                   className="bg-white/50 backdrop-blur-md hover:bg-white border border-white/60 text-graphite px-8 py-4 rounded-full font-semibold text-lg transition-all flex items-center justify-center gap-2">
                  Ver Tratamentos <ChevronRight className="w-5 h-5" />
                </a>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- SOBRE NÓS --- */}
      <section id="sobre" className="py-24 bg-white relative">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
              className="relative"
            >
              <div className="absolute -inset-4 bg-sage/10 rounded-3xl transform -rotate-3 z-0"></div>
              <img 
                src={`https://image.pollinations.ai/prompt/professional%20podiatry%20foot%20care%20clean%20medical%20spa%20photorealistic%208k${squareImageParams}`}
                alt="Profissional de Podologia"
                className="relative z-10 rounded-2xl shadow-2xl object-cover h-[600px] w-full"
              />
              <div className="absolute -bottom-10 -right-10 z-20 glass-card p-6 w-64 hidden md:block">
                <div className="flex items-center gap-4 mb-2">
                  <ShieldCheck className="w-10 h-10 text-gold" />
                  <div>
                    <h4 className="font-display font-bold text-lg">Biossegurança</h4>
                    <p className="text-xs text-graphite/70">Protocolos rígidos de esterilização</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              <motion.span variants={fadeUp} className="text-gold font-bold tracking-widest uppercase text-sm mb-4 block">Sobre a Clínica</motion.span>
              <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-bold mb-6 leading-tight">Cuidado Especializado que Transforma Vidas</motion.h2>
              <motion.p variants={fadeUp} className="text-graphite/70 text-lg leading-relaxed mb-6">
                Localizada estrategicamente no Centro de Diadema, a <strong>Arini Podologia e Estética</strong> nasceu do desejo de oferecer um padrão de excelência incomparável. Nós não apenas tratamos unhas ou pele; nós resgatamos a autoestima e promovemos alívio imediato através de protocolos exclusivos.
              </motion.p>
              <motion.p variants={fadeUp} className="text-graphite/70 text-lg leading-relaxed mb-8">
                Nossa sala VIP foi projetada para garantir total privacidade e conforto. Com mais de 300 avaliações positivas, somos a escolha número um para quem não abre mão de qualidade, segurança e resultados reais.
              </motion.p>

              <motion.div variants={fadeUp} className="flex flex-col gap-4">
                {[
                  "Profissionais altamente capacitadas.",
                  "Equipamentos de última geração.",
                  "Ambiente climatizado e relaxante.",
                  "Atendimento personalizado e humanizado."
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle2 className="w-6 h-6 text-sage" />
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- SEÇÃO VIP / EXCLUSIVIDADE --- */}
      <section id="spa" className="py-32 relative overflow-hidden bg-graphite text-white">
        <div className="absolute inset-0 opacity-40">
          <img 
            src={`https://image.pollinations.ai/prompt/relaxing%20foot%20spa%20with%20flowers%20and%20essential%20oils%20luxury%20photorealistic${imageParams}`}
            alt="Spa dos Pés VIP"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-graphite via-graphite/90 to-transparent"></div>
        
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="max-w-2xl">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.div variants={fadeUp} className="flex items-center gap-2 text-gold mb-6">
                <Sparkles className="w-5 h-5" />
                <span className="font-semibold tracking-widest uppercase text-sm">Experiência Signature</span>
              </motion.div>
              <motion.h2 variants={fadeUp} className="text-5xl md:text-6xl font-bold mb-6">
                O Protocolo <br/><span className="text-gold italic">Spa dos Pés Arini</span>
              </motion.h2>
              <motion.p variants={fadeUp} className="text-lg text-white/80 leading-relaxed mb-10">
                Esqueça tudo o que você sabe sobre podologia tradicional. Desenvolvemos um protocolo exclusivo de relaxamento profundo que combina esfoliação terapêutica, hidratação profunda com óleos essenciais nobres e massagem reflexológica. Um oásis de tranquilidade em meio à agitação de Diadema.
              </motion.p>
              
              <motion.a 
                variants={fadeUp}
                href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-white text-graphite px-8 py-4 rounded-full font-bold text-lg hover:bg-gold hover:text-white transition-colors"
              >
                Reservar Meu Momento <ChevronRight className="w-5 h-5" />
              </motion.a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- SERVIÇOS --- */}
      <section id="servicos" className="py-24 bg-cream relative">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Nossos <span className="text-gold italic">Tratamentos</span></h2>
            <p className="text-lg text-graphite/70">
              Soluções completas para a saúde dos seus pés e a beleza do seu corpo, realizadas por especialistas dedicados ao seu bem-estar.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="glass-card overflow-hidden group cursor-pointer"
            >
              <div className="h-64 overflow-hidden relative">
                <div className="absolute inset-0 bg-graphite/20 group-hover:bg-transparent transition-colors z-10"></div>
                <img src={`https://image.pollinations.ai/prompt/professional%20podiatry%20treating%20ingrown%20nail%20clean%20clinic%20photorealistic${squareImageParams}`} alt="Podologia Clínica" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="p-8 relative bg-white">
                <div className="absolute -top-6 right-8 w-12 h-12 bg-gold rounded-full flex items-center justify-center text-white shadow-lg z-20">
                  <Activity className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold mb-3">Podologia Clínica</h3>
                <p className="text-graphite/70 mb-6">Tratamento especializado para unhas encravadas (onicocriptose), calosidades, pés diabéticos e fissuras. Alívio imediato da dor com técnicas assépticas.</p>
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="text-gold font-bold flex items-center gap-2 hover:gap-4 transition-all uppercase text-sm tracking-wide">
                  Agendar Sessão <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>

            {/* Card 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              whileHover={{ y: -10 }}
              className="glass-card overflow-hidden group cursor-pointer"
            >
              <div className="h-64 overflow-hidden relative">
                <div className="absolute inset-0 bg-graphite/20 group-hover:bg-transparent transition-colors z-10"></div>
                <img src={`https://image.pollinations.ai/prompt/luxurious%20facial%20aesthetics%20spa%20treatment%20relaxing%20warm%20light%20photorealistic${squareImageParams}`} alt="Estética Facial e Corporal" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="p-8 relative bg-white">
                <div className="absolute -top-6 right-8 w-12 h-12 bg-sage rounded-full flex items-center justify-center text-white shadow-lg z-20">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold mb-3">Estética Avançada</h3>
                <p className="text-graphite/70 mb-6">Limpeza de pele profunda, tratamentos rejuvenescedores, massagens modeladoras e relaxantes. Realce sua beleza natural com protocolos premium.</p>
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="text-sage font-bold flex items-center gap-2 hover:gap-4 transition-all uppercase text-sm tracking-wide">
                  Agendar Sessão <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>

            {/* Card 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              whileHover={{ y: -10 }}
              className="glass-card overflow-hidden group cursor-pointer"
            >
              <div className="h-64 overflow-hidden relative">
                <div className="absolute inset-0 bg-graphite/20 group-hover:bg-transparent transition-colors z-10"></div>
                <img src={`https://image.pollinations.ai/prompt/foot%20reflexology%20massage%20spa%20environment%20luxurious%20photorealistic${squareImageParams}`} alt="Reflexologia" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="p-8 relative bg-white">
                <div className="absolute -top-6 right-8 w-12 h-12 bg-nude rounded-full flex items-center justify-center text-graphite shadow-lg z-20">
                  <Flower2 className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold mb-3">Reflexologia Podal</h3>
                <p className="text-graphite/70 mb-6">Terapia milenar que estimula pontos específicos nos pés, promovendo relaxamento de corpo inteiro, alívio do estresse e equilíbrio energético.</p>
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="text-gold-dark font-bold flex items-center gap-2 hover:gap-4 transition-all uppercase text-sm tracking-wide">
                  Agendar Sessão <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- DIFERENCIAIS --- */}
      <section className="py-24 bg-white border-t border-cream">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: <Award className="w-8 h-8"/>, title: "Especialização", desc: "Profissionais formadas e em constante atualização." },
              { icon: <ShieldCheck className="w-8 h-8"/>, title: "Biossegurança Total", desc: "Autoclave e materiais 100% descartáveis e esterilizados." },
              { icon: <MapPin className="w-8 h-8"/>, title: "Fácil Acesso", desc: "No coração de Diadema, próximo à Marisa e Marabraz." },
              { icon: <Clock className="w-8 h-8"/>, title: "Atendimento VIP", desc: "Sala individual, sem esperas, focada apenas em você." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6"
              >
                <div className="w-16 h-16 mx-auto bg-nude/30 rounded-2xl flex items-center justify-center text-gold-dark mb-6">
                  {item.icon}
                </div>
                <h4 className="text-xl font-bold mb-3">{item.title}</h4>
                <p className="text-graphite/70">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- DEPOIMENTOS --- */}
      <section id="depoimentos" className="py-24 bg-sage/5 relative">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">O que nossas clientes dizem</h2>
            <div className="flex justify-center text-gold mb-4">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-6 h-6 fill-current" />)}
            </div>
            <p className="text-lg font-bold text-graphite">Nota 4.9 baseada em 336 avaliações no Google</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Juliana Mendes", text: "Cheguei com muita dor devido a uma unha encravada que me incomodava há meses. O atendimento foi impecável, não senti dor no procedimento e o ambiente é um luxo! Melhor podologia de Diadema." },
              { name: "Fernanda Costa", text: "Fiz o Spa dos Pés e a limpeza de pele. A sensação de relaxamento é indescritível. A clínica é super limpa, cheirosa e a profissional é um amor de pessoa. Recomendo de olhos fechados." },
              { name: "Roberto Almeida", text: "Sofro com pé diabético e preciso de cuidados muito específicos. Encontrei na Arini a segurança e higiene que procurava. Atendimento super técnico e atencioso. Virei cliente fiel." }
            ].map((review, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-xl shadow-graphite/5 border border-cream relative"
              >
                <div className="text-gold mb-4 flex">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-graphite/80 mb-6 italic">"{review.text}"</p>
                <h5 className="font-bold">{review.name}</h5>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- LOCALIZAÇÃO & FOOTER --- */}
      <footer className="bg-graphite pt-24 pb-8 text-white relative">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-2 gap-16 mb-16">
            <div>
              <div className="flex items-center gap-2 mb-8">
                <Flower2 className="w-8 h-8 text-gold" />
                <span className="font-display font-bold text-3xl tracking-tight">Arini<span className="text-gold">.</span></span>
              </div>
              <p className="text-white/70 text-lg mb-10 max-w-md leading-relaxed">
                Elevando o padrão de cuidados podológicos e estéticos. Saúde, conforto e sofisticação em um só lugar.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-gold shrink-0 mt-1" />
                  <div>
                    <h5 className="font-bold mb-1 text-lg">Localização Privilegiada</h5>
                    <p className="text-white/70 leading-relaxed">
                      Av. São José, 54 - Sala 01 - Centro<br/>
                      Diadema - SP, 09910-380<br/>
                      <span className="text-gold text-sm mt-1 block">(Em cima das lojas Marabraz, próximo à Marisa)</span>
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <Phone className="w-6 h-6 text-gold shrink-0" />
                  <div>
                    <h5 className="font-bold mb-1 text-lg">Contato Rápido</h5>
                    <a href={WHATSAPP_LINK} className="text-white/70 hover:text-gold transition-colors">(11) 95268-1111</a>
                  </div>
                </div>
              </div>
            </div>

            {/* MAPS IFRAME */}
            <div className="relative">
              <div className="absolute -inset-2 bg-gradient-to-tr from-gold to-sage opacity-20 rounded-[2rem] blur-xl"></div>
              <div className="bg-white/5 p-2 rounded-3xl border border-white/10 backdrop-blur-sm relative h-full min-h-[400px]">
                <iframe 
                  className="w-full h-full rounded-2xl grayscale contrast-125 opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-700" 
                  loading="lazy" 
                  allowFullScreen 
                  src="https://maps.google.com/maps?q=-23.686333,-46.626003&z=16&output=embed"
                ></iframe>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-white/50 text-sm">
            <p>&copy; {new Date().getFullYear()} Arini Podologia e Estética. Todos os direitos reservados.</p>
            <p className="mt-2 md:mt-0">Desenvolvido com excelência.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

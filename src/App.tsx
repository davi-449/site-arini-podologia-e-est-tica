import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MapPin, 
  Phone, 
  Clock, 
  Star, 
  ChevronRight, 
  Menu, 
  X, 
  CheckCircle2, 
  Sparkle,
  Leaf,
  Droplets,
  Heart
} from 'lucide-react';

const WHATSAPP_URL = "https://wa.me/5511952681111?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20na%20Arini.";

// Animation variants
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

export default function App() {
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
    <div className="min-h-screen bg-arini-light font-sans text-arini-dark">
      
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-white/80 backdrop-blur-xl border-b border-white/20 shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <span className="font-display font-semibold text-2xl tracking-tight text-arini-dark">
              Arini<span className="text-arini-nude">.</span>
            </span>
          </motion.div>

          <div className="hidden md:flex items-center gap-8 font-medium text-sm text-arini-dark/80">
            <a href="#sobre" className="hover:text-arini-nude transition-colors">A Clínica</a>
            <a href="#servicos" className="hover:text-arini-nude transition-colors">Especialidades</a>
            <a href="#protocolo" className="hover:text-arini-nude transition-colors">Protocolo Arini</a>
            <a href="#depoimentos" className="hover:text-arini-nude transition-colors">Relatos</a>
            <a 
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-arini-dark text-white px-6 py-3 rounded-full hover:bg-arini-nude transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Agendar Avaliação
            </a>
          </div>

          <button 
            className="md:hidden text-arini-dark"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-[72px] left-0 w-full bg-white/95 backdrop-blur-xl z-40 border-b border-gray-100 overflow-hidden md:hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              <a href="#sobre" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium py-2 border-b border-gray-100">A Clínica</a>
              <a href="#servicos" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium py-2 border-b border-gray-100">Especialidades</a>
              <a href="#protocolo" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium py-2 border-b border-gray-100">Protocolo Arini</a>
              <a 
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 bg-arini-dark text-white text-center px-6 py-4 rounded-xl font-medium"
              >
                Agendar Agora
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://image.pollinations.ai/prompt/luxurious%20spa%20massage%20room%20warm%20lighting%20photorealistic%208k%20nude%20tones?width=1920&height=1080&nologo=true" 
            alt="Ambiente Luxuoso Arini" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-arini-light/95 via-arini-light/80 to-arini-light/95 backdrop-blur-[2px]"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="max-w-2xl"
            >
              <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel mb-6">
                <span className="w-2 h-2 rounded-full bg-arini-nude animate-pulse"></span>
                <span className="text-sm font-medium text-arini-dark/80 tracking-wide uppercase">Diadema, SP</span>
              </motion.div>
              
              <motion.h1 variants={fadeUp} className="text-5xl md:text-6xl lg:text-7xl font-display font-semibold leading-[1.1] mb-6">
                A Referência em <span className="text-arini-nude">Podologia</span> e Estética Avançada.
              </motion.h1>
              
              <motion.p variants={fadeUp} className="text-lg md:text-xl text-arini-dark/70 mb-10 leading-relaxed max-w-xl">
                Descubra o padrão ouro em cuidados com a sua saúde e beleza. Tratamentos exclusivos em um ambiente projetado para o seu bem-estar absoluto, bem no centro de Diadema.
              </motion.p>
              
              <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
                <a 
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-arini-nude text-white px-8 py-4 rounded-full font-medium flex items-center justify-center gap-2 hover:bg-arini-nudedark transition-all duration-300 shadow-xl shadow-arini-nude/20 hover:-translate-y-1"
                >
                  Agendar minha Avaliação
                  <ChevronRight size={20} />
                </a>
                <a 
                  href="#servicos"
                  className="px-8 py-4 rounded-full font-medium flex items-center justify-center gap-2 bg-white/50 border border-arini-nude/20 hover:bg-white text-arini-dark transition-all duration-300"
                >
                  Ver Tratamentos
                </a>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-12 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-gray-100"
          >
            <motion.div variants={fadeUp} className="flex flex-col items-center text-center px-4">
              <div className="flex text-yellow-400 mb-2">
                {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
              </div>
              <p className="text-3xl font-display font-semibold text-arini-dark mb-1">4.9/5</p>
              <p className="text-sm text-arini-dark/60 font-medium">336+ Avaliações Reais</p>
            </motion.div>
            
            <motion.div variants={fadeUp} className="flex flex-col items-center text-center px-4">
              <p className="text-3xl font-display font-semibold text-arini-dark mb-1">5+</p>
              <p className="text-sm text-arini-dark/60 font-medium">Anos de Excelência</p>
            </motion.div>
            
            <motion.div variants={fadeUp} className="flex flex-col items-center text-center px-4">
              <p className="text-3xl font-display font-semibold text-arini-dark mb-1">100%</p>
              <p className="text-sm text-arini-dark/60 font-medium">Foco no Paciente</p>
            </motion.div>
            
            <motion.div variants={fadeUp} className="flex flex-col items-center text-center px-4">
              <p className="text-3xl font-display font-semibold text-arini-dark mb-1">VIP</p>
              <p className="text-sm text-arini-dark/60 font-medium">Atendimento Premium</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Sobre Nós */}
      <section id="sobre" className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="relative"
            >
              <div className="absolute -inset-4 bg-arini-sage/10 rounded-[2.5rem] transform -rotate-3"></div>
              <img 
                src="https://image.pollinations.ai/prompt/premium%20aesthetics%20clinic%20interior%20bright%20clean%20sage%20green%20and%20nude%20decor%208k%20photorealistic?width=800&height=1000&nologo=true" 
                alt="Interior Clínica Arini" 
                className="relative rounded-[2rem] shadow-2xl object-cover w-full h-[600px]"
              />
              <div className="absolute -bottom-8 -right-8 glass-panel p-6 rounded-2xl max-w-xs">
                <p className="text-arini-dark font-medium leading-tight">
                  "Um espaço criado meticulosamente para o seu refúgio e renovação."
                </p>
              </div>
            </motion.div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-display font-semibold mb-6">
                A Excelência em cada detalhe da sua <span className="text-arini-nude">recuperação</span>.
              </motion.h2>
              <motion.p variants={fadeUp} className="text-lg text-arini-dark/70 mb-6 leading-relaxed">
                Localizada no coração de Diadema (Av. São José), a <strong>Arini Podologia e Estética</strong> nasceu com um propósito claro: elevar o padrão de cuidado pessoal na região. Não somos apenas uma clínica, somos um santuário de saúde e estética dedicado a resultados reais e duradouros.
              </motion.p>
              <motion.p variants={fadeUp} className="text-lg text-arini-dark/70 mb-10 leading-relaxed">
                Utilizamos equipamentos de última geração, protocolos exclusivos e um atendimento que prioriza a sua individualidade, o seu conforto e o seu tempo.
              </motion.p>

              <motion.ul variants={staggerContainer} className="space-y-4 mb-10">
                {[
                  "Profissionais altamente especializados.",
                  "Ambiente rigorosamente esterilizado.",
                  "Localização privilegiada no Centro de Diadema.",
                  "Tratamentos personalizados para o seu biotipo."
                ].map((item, index) => (
                  <motion.li variants={fadeUp} key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="text-arini-sage flex-shrink-0" size={24} />
                    <span className="text-arini-dark/80 font-medium">{item}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section id="servicos" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-arini-sage font-medium tracking-wider uppercase text-sm mb-4 block"
            >
              Nossas Especialidades
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-display font-semibold mb-6"
            >
              Tratamentos que elevam a sua <span className="text-arini-nude">autoestima</span>.
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="group rounded-3xl overflow-hidden bg-[#F9F9F8] border border-gray-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              <div className="h-64 overflow-hidden relative">
                <img 
                  src="https://image.pollinations.ai/prompt/luxurious%20foot%20spa%20treatment%20water%20flowers%20photorealistic%20close%20up%208k?width=800&height=800&nologo=true" 
                  alt="Podologia Clínica" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 glass-panel p-2 rounded-full">
                  <Leaf className="text-arini-nude" size={20} />
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-display font-semibold mb-3">Podologia Clínica Premium</h3>
                <p className="text-arini-dark/70 mb-6 leading-relaxed">
                  Tratamento especializado para a saúde integral dos seus pés. Soluções indolores para unhas encravadas, calosidades e ressecamento profundo, devolvendo conforto e estética.
                </p>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-arini-nude font-medium inline-flex items-center gap-2 hover:text-arini-nudedark transition-colors">
                  Saber mais <ChevronRight size={16} />
                </a>
              </div>
            </motion.div>

            {/* Card 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="group rounded-3xl overflow-hidden bg-[#F9F9F8] border border-gray-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              <div className="h-64 overflow-hidden relative">
                <img 
                  src="https://image.pollinations.ai/prompt/woman%20receiving%20luxurious%20facial%20treatment%20spa%20glowing%20skin%20photorealistic?width=800&height=800&nologo=true" 
                  alt="Estética Facial" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 glass-panel p-2 rounded-full">
                  <Sparkle className="text-arini-sage" size={20} />
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-display font-semibold mb-3">Estética Facial Avançada</h3>
                <p className="text-arini-dark/70 mb-6 leading-relaxed">
                  Protocolos faciais que devolvem a luminosidade e a juventude da sua pele. Limpeza de pele profunda, peelings e hidratações com dermocosméticos de alta performance.
                </p>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-arini-sage font-medium inline-flex items-center gap-2 hover:text-arini-sagedark transition-colors">
                  Saber mais <ChevronRight size={16} />
                </a>
              </div>
            </motion.div>

            {/* Card 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="group rounded-3xl overflow-hidden bg-[#F9F9F8] border border-gray-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              <div className="h-64 overflow-hidden relative">
                <img 
                  src="https://image.pollinations.ai/prompt/luxurious%20body%20massage%20spa%20oils%20warm%20light%20photorealistic?width=800&height=800&nologo=true" 
                  alt="Estética Corporal" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 glass-panel p-2 rounded-full">
                  <Droplets className="text-arini-nude" size={20} />
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-display font-semibold mb-3">Terapias Corporais</h3>
                <p className="text-arini-dark/70 mb-6 leading-relaxed">
                  Tratamentos estéticos corporais focados em redução de medidas, flacidez e relaxamento profundo. Uma verdadeira pausa na sua rotina para reconectar corpo e mente.
                </p>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-arini-nude font-medium inline-flex items-center gap-2 hover:text-arini-nudedark transition-colors">
                  Saber mais <ChevronRight size={16} />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Protocolo Arini (Exclusividade VIP) */}
      <section id="protocolo" className="relative py-32 overflow-hidden bg-arini-dark text-white">
        <div className="absolute inset-0 z-0 opacity-40">
          <img 
            src="https://image.pollinations.ai/prompt/dark%20moody%20luxurious%20spa%20room%20candles%20gold%20details%20photorealistic%208k?width=1920&height=1080&nologo=true" 
            alt="Ambiente VIP" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-arini-dark via-arini-dark/80 to-arini-dark"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto glass-panel-dark rounded-[3rem] p-12 md:p-20 border border-white/10"
          >
            <Heart className="w-12 h-12 text-arini-nude mx-auto mb-8 opacity-80" />
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-semibold mb-8 tracking-tight">
              O Protocolo Arini de <br/> <span className="text-arini-nude">Renovação Absoluta.</span>
            </h2>
            <p className="text-lg md:text-xl text-white/70 mb-10 leading-relaxed font-light">
              Nós entendemos que a verdadeira estética começa de dentro para fora. Criamos um protocolo exclusivo na clínica Arini, em Diadema, que une técnicas avançadas de podologia e estética com um ambiente de aromaterapia, cromoterapia e relaxamento sonoro. Não é apenas uma sessão, é a sua assinatura de amor-próprio.
            </p>
            <a 
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-arini-dark px-8 py-4 rounded-full font-medium hover:bg-arini-nude hover:text-white transition-all duration-300 hover:scale-105"
            >
              Vivenciar a Experiência Arini
            </a>
          </motion.div>
        </div>
      </section>

      {/* Depoimentos */}
      <section id="depoimentos" className="py-24 bg-arini-light">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-semibold mb-6">
              A palavra de quem <span className="text-arini-sage">confia em nós</span>.
            </h2>
            <p className="text-lg text-arini-dark/70">
              Faça parte das centenas de clientes de Diadema e região que transformaram sua qualidade de vida com a Arini.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                text: "Profissionalismo impecável! O ambiente é extremamente limpo e relaxante. Resolveu meu problema de unha encravada sem dor, algo que eu achava impossível. Recomendo de olhos fechados no centro de Diadema.",
                name: "Juliana Santos",
                service: "Podologia Clínica"
              },
              {
                text: "A limpeza de pele da Arini é um verdadeiro SPA. Saí de lá me sentindo renovada, a pele com um viço incrível. O atendimento é super exclusivo e atencioso. Virei cliente fixa!",
                name: "Mariana Costa",
                service: "Estética Facial"
              },
              {
                text: "Lugar maravilhoso! Fácil acesso ali na Av. São José. As massagens corporais são perfeitas, ambiente climatizado, música relaxante. É o meu momento da semana para desligar do mundo.",
                name: "Fernanda Lima",
                service: "Terapias Corporais"
              }
            ].map((dep, i) => (
               <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-gray-50 relative"
              >
                <div className="flex text-yellow-400 mb-6">
                  {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
                </div>
                <p className="text-arini-dark/80 mb-8 italic leading-relaxed">"{dep.text}"</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold font-display text-lg">{dep.name}</p>
                    <p className="text-sm text-arini-nude font-medium">{dep.service}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Localização e Contato */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-display font-semibold mb-6">
                Sua nova <span className="text-arini-nude">clínica de confiança</span>.
              </h2>
              <p className="text-lg text-arini-dark/70 mb-10 leading-relaxed">
                Estamos localizados em um ponto estratégico e de fácil acesso no Centro de Diadema, com estrutura completa para receber você com máximo conforto e discrição.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-arini-sage/10 p-3 rounded-full text-arini-sage mt-1">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xl font-display mb-1">Endereço</h4>
                    <p className="text-arini-dark/70 leading-relaxed">
                      Av. São José, 54 - Sala 01 - Centro<br/>
                      Diadema - SP, 09910-380<br/>
                      <span className="text-sm font-medium mt-1 inline-block bg-gray-100 px-2 py-1 rounded">Em cima das lojas Marabraz, próximo à Marisa</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-arini-nude/10 p-3 rounded-full text-arini-nude mt-1">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xl font-display mb-1">Contato Exclusivo</h4>
                    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-arini-dark/70 hover:text-arini-nude transition-colors block">
                      (11) 95268-1111 (WhatsApp)
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-arini-dark/5 p-3 rounded-full text-arini-dark mt-1">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xl font-display mb-1">Horário de Atendimento</h4>
                    <p className="text-arini-dark/70">
                      Segunda a Sexta: 09:00 - 19:00<br/>
                      Sábado: 09:00 - 14:00 (Agendamento prévio)
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="h-[500px] w-full rounded-3xl overflow-hidden shadow-2xl border border-gray-100 relative group"
            >
              <div className="absolute inset-0 bg-arini-dark/5 group-hover:bg-transparent transition-colors z-10 pointer-events-none"></div>
              {/* Latitude: -23.686333, Longitude: -46.626003 */}
              <iframe 
                className="w-full h-full border-0" 
                loading="lazy" 
                allowFullScreen 
                src="https://maps.google.com/maps?q=-23.686333,-46.626003&z=16&output=embed"
                title="Localização Arini Podologia e Estética"
              ></iframe>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-arini-dark text-white py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <span className="font-display font-semibold text-2xl tracking-tight block mb-2">
                Arini<span className="text-arini-nude">.</span>
              </span>
              <p className="text-white/50 text-sm">
                Podologia Clínica e Estética Avançada.<br/>
                CNPJ: 00.000.000/0000-00 (Exemplo)
              </p>
            </div>
            
            <div className="text-center md:text-right">
              <p className="text-white/50 text-sm mb-2">
                © 2026 Arini Podologia e Estética.<br className="md:hidden" /> Todos os direitos reservados.
              </p>
              <a href="#" className="text-white/30 text-xs hover:text-white transition-colors">Política de Privacidade</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

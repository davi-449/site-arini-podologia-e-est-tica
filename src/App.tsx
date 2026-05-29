import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { MapPin, Star, CheckCircle2, Sparkles, Phone, Clock } from 'lucide-react';
import { ImagePlaceholder } from './ImagePlaceholder';

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-20 pb-12 overflow-hidden">
      <div className="absolute inset-0 z-0 bg-nude-50">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_0%_0%,rgba(161,185,173,0.15),transparent_50%)]"></div>
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_100%_100%,rgba(201,154,117,0.1),transparent_50%)]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 max-w-2xl text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-md border border-white mb-6 shadow-sm">
              <Star className="w-4 h-4 text-sage-600 fill-sage-600" />
              <span className="text-sm font-semibold tracking-wide text-sage-800 uppercase">4.9/5 em Diadema (336+ Avaliações)</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 text-sage-900">
              A Excelência em <span className="text-transparent bg-clip-text bg-gradient-to-r from-sage-600 to-nude-600">Podologia & Estética</span>
            </h1>
            
            <p className="text-lg md:text-xl text-sage-700 mb-10 leading-relaxed font-light">
              Descubra o cuidado premium que seus pés e seu corpo merecem. Na Arini Podologia e Estética, unimos tecnologia avançada e conforto absoluto no coração de Diadema.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <a 
                href="https://wa.me/5511952681111" 
                className="w-full sm:w-auto px-8 py-4 bg-sage-800 text-white rounded-full font-medium text-lg hover:bg-sage-900 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 text-center"
              >
                Agendar Minha Avaliação VIP
              </a>
              
              <div className="flex items-center gap-3 text-sage-600 text-sm font-medium mt-4 sm:mt-0">
                <MapPin className="w-5 h-5" />
                <span className="text-left">Centro, Diadema - SP<br/>Próximo à Marisa</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="flex-1 w-full max-w-lg lg:max-w-none relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-tr from-sage-200 to-nude-200 rounded-[2.5rem] blur-2xl opacity-50"></div>
            <ImagePlaceholder 
              text="Hero Image: Procedimento Estético Premium / Paciente Sorrindo" 
              className="h-[500px] lg:h-[600px] w-full rounded-[2.5rem] shadow-2xl border-4 border-white relative z-10"
            />
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section className="py-24 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="flex-1"
          >
            <h2 className="text-sm font-bold tracking-widest text-nude-600 uppercase mb-3">O Padrão Arini</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-sage-900 mb-6 leading-tight">
              Mais que estética, uma <span className="font-light italic">experiência de renovação</span>.
            </h3>
            
            <p className="text-sage-700 text-lg mb-6 leading-relaxed">
              Localizada estrategicamente no Centro de Diadema, a Arini Podologia e Estética nasceu com um propósito claro: elevar o padrão de cuidado com a sua saúde e beleza. Não somos apenas uma clínica, somos o seu refúgio de bem-estar.
            </p>
            
            <p className="text-sage-700 text-lg mb-8 leading-relaxed">
              Com mais de 330 avaliações excepcionais, nossa equipe domina as técnicas mais modernas de podologia avançada e tratamentos estéticos, garantindo resultados que você sente e vê desde a primeira sessão.
            </p>

            <ul className="space-y-4">
              {['Ambiente rigorosamente esterilizado e climatizado', 'Profissionais com especialização avançada', 'Atendimento humanizado e sem pressa', 'Localização privilegiada no coração de Diadema'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sage-800 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-nude-500" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="flex-1 w-full"
          >
            <div className="relative">
              <ImagePlaceholder 
                text="Fachada Elegante / Recepção Arini / Detalhe de Equipamentos" 
                className="h-[600px] w-full rounded-3xl shadow-xl"
              />
              <div className="absolute -bottom-8 -right-8 bg-sage-800 text-white p-8 rounded-3xl shadow-2xl max-w-xs backdrop-blur-md bg-opacity-95">
                <p className="text-4xl font-bold mb-2">4.9<span className="text-sage-400 text-2xl">/5</span></p>
                <p className="text-sm text-sage-200">A clínica mais bem avaliada da região. Mais de 330 clientes satisfeitos.</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

const Exclusive = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-sage-900 text-white">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[70%] bg-nude-600/20 blur-[120px] rounded-full"></div>
        <div className="absolute -bottom-[20%] -left-[10%] w-[50%] h-[70%] bg-sage-500/30 blur-[120px] rounded-full"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center justify-center p-3 bg-white/10 rounded-full mb-6 backdrop-blur-md border border-white/20">
            <Sparkles className="w-6 h-6 text-nude-300" />
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight">
            O Spa Exclusivo Arini. <br/>
            <span className="font-light italic text-nude-200">Seu Momento VIP em Diadema.</span>
          </h2>
          
          <p className="text-xl md:text-2xl text-sage-200 mb-12 font-light leading-relaxed">
            Esqueça as clínicas convencionais. Na Arini Podologia e Estética, criamos um protocolo de atendimento onde você é o centro absoluto das atenções. Da aromaterapia na recepção ao cuidado pós-tratamento, cada segundo é desenhado para o seu relaxamento.
          </p>
          
          <a 
            href="https://wa.me/5511952681111" 
            className="inline-block px-10 py-5 bg-nude-500 text-sage-950 rounded-full font-bold text-lg hover:bg-nude-400 transition-all shadow-[0_0_40px_rgba(201,154,117,0.3)] hover:shadow-[0_0_60px_rgba(201,154,117,0.5)] hover:-translate-y-1"
          >
            Reservar Meu Momento Arini
          </a>
        </motion.div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Podologia Avançada",
      desc: "Tratamento completo e indolor para unhas encravadas, calosidades e saúde integral dos pés, com esterilização cirúrgica.",
      imgText: "Detalhe: Tratamento Podológico Cuidadoso"
    },
    {
      title: "Estética Facial Premium",
      desc: "Limpeza de pele profunda, hidratação e protocolos anti-aging para realçar sua beleza natural com produtos de alta tecnologia.",
      imgText: "Limpeza de Pele / Spa Facial"
    },
    {
      title: "Massoterapia e Relaxamento",
      desc: "Técnicas exclusivas para alívio de tensões, drenagem linfática e revitalização corporal completa.",
      imgText: "Massagem Relaxante / Pedras Quentes"
    }
  ];

  return (
    <section className="py-24 bg-nude-50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-sage-600 uppercase mb-3">Nossos Protocolos</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-sage-900 mb-6">
            Especialidades Arini
          </h3>
          <p className="text-lg text-sage-700">
            Cada tratamento é personalizado após uma rigorosa avaliação, garantindo que você receba exatamente o que seu corpo necessita.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((srv, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              className="bg-white rounded-[2rem] p-6 shadow-xl border border-sage-100 hover:shadow-2xl transition-all group"
            >
              <div className="overflow-hidden rounded-2xl mb-6 h-64">
                <ImagePlaceholder 
                  text={srv.imgText} 
                  className="w-full h-full group-hover:scale-105 transition-transform duration-700" 
                />
              </div>
              <h4 className="text-2xl font-bold text-sage-900 mb-3">{srv.title}</h4>
              <p className="text-sage-700 leading-relaxed mb-6">{srv.desc}</p>
              <a 
                href="https://wa.me/5511952681111" 
                className="inline-flex items-center text-nude-600 font-bold hover:text-nude-700 transition-colors"
              >
                Saber mais e agendar <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section className="py-24 bg-sage-50 relative">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-sage-900 mb-6">
            A Voz de Quem Confia
          </h2>
          <p className="text-lg text-sage-700">
            Fazer parte da rotina de autocuidado de centenas de pessoas em Diadema é o nosso maior orgulho. Veja o que dizem sobre nós.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { name: "Luciana Almeida", text: "Atendimento impecável! O melhor espaço de Diadema. Resolveram meu problema na unha sem dor nenhuma." },
            { name: "Roberto Silva", text: "Ambiente extremamente limpo e profissionais muito educados. A avaliação é 4.9 com toda certeza, recomendo." },
            { name: "Mariana Costa", text: "A limpeza de pele foi incrível, saí de lá renovada. A Arini realmente tem um diferencial no cuidado com o cliente." }
          ].map((t, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-lg border border-nude-100 relative"
            >
              <div className="flex text-nude-500 mb-4">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-sage-800 italic mb-6">"{t.text}"</p>
              <p className="font-bold text-sage-900">— {t.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const MapSection = () => {
  const lat = "-23.686333";
  const lng = "-46.626003";

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-12 bg-nude-50 rounded-[3rem] p-8 md:p-12 shadow-2xl border border-nude-100">
          
          <div className="flex-1 space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-sage-900 mb-4">Como Chegar</h2>
              <p className="text-sage-700 text-lg">
                Nossa clínica está estrategicamente localizada no Centro de Diadema, com fácil acesso para você.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white rounded-full shadow-sm text-sage-600">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-sage-900 text-lg">Endereço Premium</h4>
                  <p className="text-sage-700">Av. São José, 54 - Sala 01<br/>Centro, Diadema - SP, 09910-380<br/><span className="text-sm font-medium text-sage-500 mt-1 block">Em cima das lojas Marabraz, próximo à Marisa.</span></p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-white rounded-full shadow-sm text-sage-600">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-sage-900 text-lg">Contato</h4>
                  <p className="text-sage-700">Whatsapp: (11) 95268-1111</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-white rounded-full shadow-sm text-sage-600">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-sage-900 text-lg">Horário de Funcionamento</h4>
                  <p className="text-sage-700">Atendimento com hora marcada para garantir sua exclusividade.</p>
                </div>
              </div>
            </div>
            
            <a 
              href="https://wa.me/5511952681111" 
              className="inline-block px-8 py-4 bg-sage-800 text-white rounded-full font-bold hover:bg-sage-900 transition-colors shadow-lg"
            >
              Agendar Visita
            </a>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex-1 w-full rounded-3xl overflow-hidden shadow-xl"
          >
            <iframe 
              className="w-full h-full min-h-[400px] border-0" 
              loading="lazy" 
              allowFullScreen 
              src={`https://maps.google.com/maps?q=${lat},${lng}&z=15&output=embed`}
            ></iframe>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-sage-950 text-sage-200 py-12 border-t border-sage-800">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-2xl font-display font-bold text-white mb-4">Arini Podologia e Estética</h2>
        <p className="mb-8 max-w-md mx-auto text-sage-400">
          A referência em cuidado, saúde e beleza no Centro de Diadema. Seu corpo em sua melhor versão.
        </p>
        <div className="border-t border-sage-800/50 pt-8 text-sm text-sage-500">
          &copy; {new Date().getFullYear()} Arini Podologia e Estética. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
};

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen bg-nude-50 selection:bg-sage-200 selection:text-sage-900 overflow-x-hidden">
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-sage-500 origin-left z-50"
        style={{ scaleX }}
      />
      
      <main>
        <Hero />
        <About />
        <Exclusive />
        <Services />
        <Testimonials />
        <MapSection />
      </main>
      
      <Footer />
      
      <a 
        href="https://wa.me/5511952681111" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:bg-[#1EBE5D] hover:scale-110 transition-all duration-300 flex items-center justify-center"
        aria-label="Fale conosco no WhatsApp"
      >
        <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current">
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.12-.416-.184-1.22-.45-2.327-1.44-.866-.777-1.452-1.737-1.622-2.031-.17-.295-.018-.454.13-.603.13-.13.295-.345.443-.518.148-.172.196-.295.295-.49.1-.196.05-.37-.024-.5184-.233-.561-.47-.485-.65-.494-.17-.009-.37-.009-.565-.009-.196 0-.516.074-.787.369-.27.295-1.032 1.008-1.032 2.458 0 1.45 1.056 2.853 1.203 3.05.148.196 2.074 3.166 5.023 4.438.701.303 1.248.484 1.674.62.702.224 1.342.192 1.846.116.568-.085 1.748-.713 1.994-1.402.246-.689.246-1.28.172-1.402-.074-.123-.27-.196-.565-.344z"/>
        </svg>
      </a>
    </div>
  );
}

export default App;

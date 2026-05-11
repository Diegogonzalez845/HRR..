import React, { useState } from 'react';
import { 
  Phone, 
  Star, 
  Check, 
  ArrowRight, 
  MapPin, 
  Clock, 
  Lock, 
  Building2, 
  Award,
  ChevronDown,
  Instagram,
  Facebook,
  Mail,
  Home,
  Bath,
  Utensils,
  Store,
  Paintbrush,
  Building,
  Construction,
  Key,
  Calendar,
  MessageCircle,
  Menu,
  X as CloseIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { IMAGES, SERVICES, TESTIMONIALS } from './constants';
import Chatbot from './components/Chatbot';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const serviceIcons: Record<string, React.ReactNode> = {
    Home: <Home size={28} />,
    Bath: <Bath size={28} />,
    Utensils: <Utensils size={28} />,
    Store: <Store size={28} />,
    Paintbrush: <Paintbrush size={28} />,
    Building: <Building size={28} />,
  };

  return (
    <div className="min-h-screen bg-surface selection:bg-primary/20">
      {/* 1. Navbar */}
      <header className="sticky top-0 w-full bg-surface/95 backdrop-blur-sm z-[90] border-b border-outline-variant shadow-sm px-6">
        <div className="max-w-[1200px] mx-auto h-20 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img src={IMAGES.LOGO} alt="Home Rent & Reform Logo" className="h-10 w-auto" />
            <span className="font-display text-xl font-bold text-primary tracking-tight hidden lg:block">
              Home Rent & Reform S.L.
            </span>
          </div>

          <nav className="hidden lg:flex items-center gap-8">
            {['Servicios', 'Portfolio', 'Nosotros', 'Testimonios', 'Contacto'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="text-on-surface-variant hover:text-primary font-medium transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <a href="tel:+34900000000" className="flex items-center gap-2 text-primary font-semibold hover:bg-primary/10 px-4 py-2 rounded-lg transition-all">
              <Phone size={18} />
              <span>974 000 000</span>
            </a>
            <button className="bg-primary text-on-primary px-6 py-3 rounded-lg font-bold hover:bg-primary-container transition-all shadow-md active:scale-95">
              Presupuesto gratis
            </button>
          </div>

          <button 
            className="lg:hidden p-2 text-primary"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={28} />
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[100] bg-white flex flex-col p-6"
          >
            <div className="flex justify-between items-center mb-12">
              <img src={IMAGES.LOGO} alt="Logo" className="h-10" />
              <button onClick={() => setMobileMenuOpen(false)} className="text-primary">
                <CloseIcon size={28} />
              </button>
            </div>
            <nav className="flex flex-col gap-6">
              {['Servicios', 'Portfolio', 'Nosotros', 'Testimonios', 'Contacto'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  className="text-2xl font-display font-semibold text-on-surface"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </nav>
            <div className="mt-auto space-y-4">
              <a href="tel:+34974000000" className="flex items-center gap-3 text-primary text-xl font-bold">
                <Phone size={24} /> 974 000 000
              </a>
              <button className="w-full bg-primary text-on-primary py-4 rounded-xl font-bold text-lg">
                Pedir Presupuesto
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* 2. Hero */}
        <section className="relative min-h-[85vh] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src={IMAGES.HERO} 
              alt="Huesca modern renovation" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/40 to-transparent" />
          </div>

          <div className="relative z-10 max-w-[1200px] mx-auto px-6 py-20">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-2xl"
            >
              <span className="inline-block px-3 py-1 bg-primary/10 text-primary font-bold text-xs tracking-widest uppercase rounded-full mb-6">
                Huesca & Alrededores
              </span>
              <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-[1.1] text-on-background tracking-tight">
                Tu reforma en Huesca, <span className="text-primary italic">sin sorpresas</span> y con garantía
              </h1>
              <p className="text-lg md:text-xl text-on-surface-variant mb-10 leading-relaxed max-w-lg">
                Reformas integrales, baños, cocinas y locales. Transforma tu hogar con la seguridad de un presupuesto gratuito cerrado en 24 horas.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <button className="bg-primary text-on-primary px-8 py-5 rounded-xl font-bold hover:bg-primary-container transition-all shadow-xl shadow-primary/20 text-lg active:scale-95 text-center">
                  Solicitar presupuesto ahora
                </button>
                <button className="border-2 border-primary/20 text-primary px-8 py-5 rounded-xl font-bold hover:bg-primary/5 transition-all text-lg text-center">
                  Ver proyectos realizados
                </button>
              </div>
              <div className="flex items-center flex-wrap gap-8 text-on-surface-variant py-6 border-t border-outline-variant/30">
                <div className="flex items-center gap-2 font-medium">
                  <Star className="text-primary fill-primary" size={20} />
                  <span>+10 años de experiencia</span>
                </div>
                <div className="flex items-center gap-2 font-medium">
                  <Check className="text-primary" size={20} />
                  <span>Presupuesto gratuito</span>
                </div>
                <div className="flex items-center gap-2 font-medium">
                  <MapPin className="text-primary" size={20} />
                  <span>Empresa local</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 3. Servicios */}
        <section id="servicios" className="py-24 bg-white px-6">
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-on-surface mb-4">¿Qué podemos hacer por ti?</h2>
              <div className="w-24 h-1.5 bg-primary mx-auto rounded-full" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {SERVICES.map((service, i) => (
                <motion.div 
                  key={service.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group bg-surface hover:bg-white p-10 rounded-3xl border border-outline-variant hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300 flex flex-col items-start"
                >
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <span className="text-primary group-hover:text-white transition-colors">
                      {serviceIcons[service.icon]}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-on-surface mb-3">{service.title}</h3>
                  <p className="text-on-surface-variant mb-8 leading-relaxed">
                    {service.description}
                  </p>
                  <a href="#contacto" className="mt-auto text-primary font-bold flex items-center gap-2 group-hover:gap-4 transition-all">
                    Saber más <ArrowRight size={18} />
                  </a>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Valor Diferencial */}
        <section id="nosotros" className="py-24 bg-surface-container-low px-6">
          <div className="max-w-[1200px] mx-auto">
            <h2 className="text-4xl font-bold text-on-surface text-center mb-16 max-w-3xl mx-auto leading-tight">
              La reforma que imaginas, <span className="text-primary italic">sin los problemas</span> que temes
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
              {[
                { icon: <Clock size={40} />, title: "Plazos cumplidos", desc: "Nos comprometemos por escrito a finalizar en la fecha pactada." },
                { icon: <Lock size={40} />, title: "Presupuesto cerrado", desc: "Sin sorpresas de última hora. Lo que firmamos es lo que pagas." },
                { icon: <Building2 size={40} />, title: "Empresa local", desc: "Sede en Huesca. Disponibilidad inmediata y trato directo." },
                { icon: <Award size={40} />, title: "Garantía total", desc: "Materiales de primera calidad y ejecución experta avalada." }
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center text-center">
                  <div className="mb-6 text-primary bg-white p-5 rounded-full shadow-lg border border-outline-variant">
                    {item.icon}
                  </div>
                  <h4 className="text-xl font-bold mb-3">{item.title}</h4>
                  <p className="text-on-surface-variant leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
            
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="mt-20 bg-primary rounded-3xl p-10 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl shadow-primary/30 text-center md:text-left"
            >
              <div className="text-on-primary max-w-xl">
                <h3 className="text-3xl font-bold mb-2 text-white">¿Tienes dudas o necesitas asesoramiento?</h3>
                <p className="text-lg opacity-90">Llámanos ahora y resuelve tus preguntas sin compromiso.</p>
              </div>
              <a href="tel:+34974000000" className="bg-white text-primary px-10 py-5 rounded-2xl font-black text-2xl flex items-center gap-4 hover:bg-surface-container transition-all active:scale-95 whitespace-nowrap">
                <Phone size={28} />
                974 000 000
              </a>
            </motion.div>
          </div>
        </section>

        {/* 5. Portfolio */}
        <section id="portfolio" className="py-24 bg-white px-6">
          <div className="max-w-[1200px] mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-on-surface mb-4 tracking-tight">Proyectos <span className="text-primary italic">reales</span></h2>
                <p className="text-on-surface-variant text-lg">Una muestra de nuestro trabajo reciente en Huesca.</p>
              </div>
              <div className="flex gap-4">
                <button className="bg-primary text-on-primary px-6 py-2 rounded-full font-bold uppercase text-xs tracking-widest">Todos</button>
                <button className="bg-surface hover:bg-primary/10 px-6 py-2 rounded-full font-bold uppercase text-xs tracking-widest transition-colors border border-outline-variant">Baños</button>
                <button className="bg-surface hover:bg-primary/10 px-6 py-2 rounded-full font-bold uppercase text-xs tracking-widest transition-colors border border-outline-variant">Cocinas</button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {[
                { title: "Reforma Baño Principal", loc: "Huesca Centro", img: IMAGES.PROJECT_BATH },
                { title: "Cocina Estilo Nórdico", loc: "Jaca", img: IMAGES.PROJECT_KITCHEN },
                { title: "Integral Piso de Época", loc: "Barbastro", img: IMAGES.PROJECT_APARTMENT }
              ].map((project, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ y: -10 }}
                  className="group rounded-3xl overflow-hidden bg-surface shadow-lg border border-outline-variant"
                >
                  <div className="h-72 overflow-hidden">
                    <img src={project.img} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  </div>
                  <div className="p-8">
                    <h4 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h4>
                    <p className="text-on-surface-variant text-sm flex items-center gap-2 mb-6 font-medium uppercase tracking-wider">
                      <MapPin size={16} className="text-primary" /> {project.loc}
                    </p>
                    <button className="text-primary font-bold uppercase text-sm tracking-widest hover:underline flex items-center gap-2">
                      Ver galería completa <ArrowRight size={16} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Proceso */}
        <section className="py-24 bg-surface px-6 relative overflow-hidden">
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-bold text-on-surface mb-4 tracking-tight">Tu reforma, <span className="text-primary italic">paso a paso</span></h2>
              <div className="w-24 h-1.5 bg-primary mx-auto rounded-full" />
            </div>
            
            <div className="relative grid grid-cols-1 md:grid-cols-5 gap-12">
              <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-[2px] bg-primary/10 -z-0" />
              {[
                { icon: <MessageCircle />, title: "1. CONTACTO", desc: "Nos cuentas tu idea inicial por teléfono o web." },
                { icon: <Calendar />, title: "2. VISITA", desc: "Visitamos el espacio para asesorarte gratis." },
                { icon: <Construction />, title: "3. PRESUPUESTO", desc: "Propuesta cerrada y detallada en 24h." },
                { icon: <Construction />, title: "4. OBRA", desc: "Ejecución profesional con nuestro equipo." },
                { icon: <Key />, title: "5. ENTREGA", desc: "Limpieza final y garantía firmada." }
              ].map((step, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex flex-col items-center text-center relative z-10"
                >
                  <div className="w-24 h-24 bg-white border-4 border-primary rounded-full flex items-center justify-center mb-6 shadow-xl text-primary font-black group hover:bg-primary hover:text-white transition-all duration-300">
                    {step.icon}
                  </div>
                  <h5 className="font-bold text-primary mb-3 text-sm tracking-widest uppercase">{step.title}</h5>
                  <p className="text-sm text-on-surface-variant font-medium leading-relaxed max-w-[150px] mx-auto">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Testimonios */}
        <section id="testimonios" className="py-24 bg-surface-container-low px-6">
          <div className="max-w-[1200px] mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
              <h2 className="text-4xl md:text-5xl font-bold text-on-surface tracking-tight">Opiniones que <span className="text-primary italic">suman</span></h2>
              <div className="flex items-center gap-4 bg-white p-6 rounded-2xl shadow-lg border border-outline-variant">
                <img src={IMAGES.GOOGLE_LOGO} alt="Google" className="w-8 h-8" />
                <div>
                  <div className="flex text-amber-500 mb-1">
                    {[1,2,3,4,5].map(s => <Star key={s} size={16} fill="currentColor" />)}
                  </div>
                  <p className="text-sm font-black text-on-surface">4.9/5 en Google Business</p>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {TESTIMONIALS.map((t, i) => (
                <motion.div 
                  key={t.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white p-10 rounded-3xl shadow-md border border-outline-variant flex flex-col h-full relative"
                >
                  <div className="flex items-center gap-4 mb-8">
                    <img src={t.image} alt={t.name} className="w-14 h-14 rounded-full object-cover ring-4 ring-primary/5" />
                    <div>
                      <h6 className="font-bold text-lg">{t.name}</h6>
                      <p className="text-primary text-xs font-bold uppercase tracking-wider">{t.service}</p>
                    </div>
                  </div>
                  <p className="italic text-on-surface-variant mb-8 flex-grow leading-relaxed text-lg">
                    "{t.text}"
                  </p>
                  <div className="flex text-amber-500 gap-1 border-t border-outline-variant/30 pt-4">
                    {[1,2,3,4,5].map(s => <Star key={s} size={16} fill="currentColor" />)}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Contacto */}
        <section id="contacto" className="py-24 bg-primary px-6 relative overflow-hidden">
          <div className="max-w-[1200px] mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="text-on-primary">
              <h2 className="text-5xl md:text-7xl font-bold mb-8 leading-tight text-white tracking-tight">
                ¿Transformamos tu hogar?
              </h2>
              <p className="text-xl md:text-2xl opacity-90 mb-12 leading-relaxed">
                Pídenos presupuesto hoy y un técnico especialista te visitará gratis. Sin compromiso, con total transparencia.
              </p>
              <div className="space-y-6">
                {[
                  "Presupuesto detallado por partidas",
                  "Asesoramiento técnico en materiales",
                  "Respuesta en menos de 24 horas"
                ].map((text, i) => (
                  <div key={i} className="flex items-center gap-4 text-xl font-medium">
                    <div className="bg-white/20 p-2 rounded-full">
                      <Check className="text-white" size={24} />
                    </div>
                    <span>{text}</span>
                  </div>
                ))}
              </div>
              <div className="mt-16 flex flex-col md:flex-row gap-8">
                <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-md border border-white/20">
                  <Phone className="mb-4 text-white" size={32} />
                  <h4 className="font-bold text-lg mb-1">Llámanos</h4>
                  <p className="text-2xl font-black">974 000 000</p>
                </div>
                <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-md border border-white/20">
                  <Mail className="mb-4 text-white" size={32} />
                  <h4 className="font-bold text-lg mb-1">Escríbenos</h4>
                  <p className="text-2xl font-black">info@reformas.es</p>
                </div>
              </div>
            </div>
            
            <motion.div 
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl"
            >
              <h3 className="text-3xl font-bold mb-8 text-on-surface">Pide presupuesto gratis</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Nombre</label>
                    <input type="text" placeholder="Ej. Juan García" className="w-full bg-surface border border-outline-variant rounded-xl p-4 focus:ring-2 focus:ring-primary outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Teléfono</label>
                    <input type="tel" placeholder="Ej. 6XX XXX XXX" className="w-full bg-surface border border-outline-variant rounded-xl p-4 focus:ring-2 focus:ring-primary outline-none transition-all" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">¿Qué necesitas reformar?</label>
                  <select className="w-full bg-surface border border-outline-variant rounded-xl p-4 focus:ring-2 focus:ring-primary outline-none transition-all">
                    <option>Reforma Integral</option>
                    <option>Baño</option>
                    <option>Cocina</option>
                    <option>Local Comercial</option>
                    <option>Otro servicio</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Detalles</label>
                  <textarea rows={4} placeholder="Cuéntanos brevemente tu proyecto..." className="w-full bg-surface border border-outline-variant rounded-xl p-4 focus:ring-2 focus:ring-primary outline-none transition-all resize-none"></textarea>
                </div>
                <button className="w-full bg-primary text-on-primary py-5 rounded-2xl font-black text-xl hover:bg-primary-container transition-all shadow-xl shadow-primary/20 active:scale-[0.98]">
                  Enviar solicitud ahora
                </button>
                <p className="text-[10px] text-center text-on-surface-variant uppercase font-bold tracking-widest">
                  Tratamos tus datos con total privacidad.
                </p>
              </form>
            </motion.div>
          </div>
        </section>

        {/* 9. FAQ */}
        <section className="py-24 bg-surface px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-16 tracking-tight">Preguntas frecuentes</h2>
            <div className="space-y-4">
              {[
                { q: "¿Cuánto tiempo suele durar una reforma?", a: "Depende del proyecto, pero una reforma integral suele durar entre 2 y 3 meses. Una cocina o baño entre 2 y 3 semanas." },
                { q: "¿Ofrecéis garantía por escrito?", a: "Absolutamente. Todos nuestros trabajos cuentan con una garantía oficial por escrito que varía entre 2 y 5 años según el tipo de obra." },
                { q: "¿Os encargáis de los permisos?", a: "Sí, nosotros gestionamos toda la burocracia con el Ayuntamiento de Huesca y las tasas correspondientes." }
              ].map((faq, i) => (
                <div key={i} className="bg-white rounded-2xl border border-outline-variant overflow-hidden">
                  <button 
                    onClick={() => toggleFaq(i)}
                    className="w-full flex justify-between items-center px-6 py-5 text-left hover:bg-surface-container transition-colors"
                  >
                    <span className="font-bold text-lg">{faq.q}</span>
                    <ChevronDown className={`text-primary transition-transform ${activeFaq === i ? 'rotate-180' : ''}`} />
                  </button>
                  <motion.div 
                    initial={false}
                    animate={{ height: activeFaq === i ? 'auto' : 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 text-on-surface-variant leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* 10. Footer */}
      <footer className="bg-surface-container border-t border-outline-variant px-6 pt-20 pb-10">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-3 mb-8">
              <img src={IMAGES.LOGO} alt="Logo" className="h-10" />
              <span className="font-display font-bold text-primary text-xl tracking-tight">Home Rent & Reform</span>
            </div>
            <p className="text-on-surface-variant mb-8 leading-relaxed">
              Expertos en reformas integrales y mantenimiento de propiedades en la provincia de Huesca.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-3 bg-white rounded-xl text-primary hover:bg-primary hover:text-white transition-all shadow-sm border border-outline-variant">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-3 bg-white rounded-xl text-primary hover:bg-primary hover:text-white transition-all shadow-sm border border-outline-variant">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          <div>
            <h5 className="font-bold text-primary uppercase text-xs tracking-widest mb-8">Servicios</h5>
            <ul className="space-y-4 text-on-surface-variant">
              <li><a href="#" className="hover:text-primary transition-colors">Reformas Integrales</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Baños y Cocinas</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Locales Comerciales</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Pintura e Interiorismo</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-primary uppercase text-xs tracking-widest mb-8">Contacto</h5>
            <ul className="space-y-4 text-on-surface-variant">
              <li className="flex gap-3">
                <MapPin className="text-primary flex-shrink-0" size={18} />
                <span>Calle Victoria, 12, Huesca</span>
              </li>
              <li className="flex gap-3">
                <Phone className="text-primary flex-shrink-0" size={18} />
                <span>974 000 000</span>
              </li>
              <li className="flex gap-3">
                <Mail className="text-primary flex-shrink-0" size={18} />
                <span>info@homerentreform.es</span>
              </li>
            </ul>
          </div>

          <div className="bg-surface-variant rounded-3xl p-2 h-48 border border-outline-variant shadow-inner flex items-center justify-center relative grayscale overflow-hidden group">
             <MapPin size={48} className="text-outline-variant group-hover:scale-110 transition-transform" />
             <span className="absolute bottom-4 text-[10px] font-black uppercase tracking-[0.2em] text-outline-variant">Huesca Centro</span>
          </div>
        </div>

        <div className="max-w-[1200px] mx-auto pt-10 border-t border-outline-variant/30 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-on-surface-variant font-medium">© 2024 Home Rent & Reform S.L. Todos los derechos reservados.</p>
          <div className="flex gap-8 text-[10px] font-bold uppercase tracking-widest text-primary">
            <a href="#" className="hover:underline">Aviso Legal</a>
            <a href="#" className="hover:underline">Privacidad</a>
            <a href="#" className="hover:underline">Cookies</a>
          </div>
        </div>
      </footer>

      <Chatbot />
    </div>
  );
}

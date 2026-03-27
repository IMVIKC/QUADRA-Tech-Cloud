/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Cloud, 
  ShieldCheck, 
  Zap, 
  Lock, 
  Server, 
  MessageCircle, 
  ArrowRight, 
  Send,
  CheckCircle2,
  Menu,
  X,
  BarChart3,
  MessageSquare,
  Globe
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SERVICES = [
  {
    title: "Ecosistemas Salesforce",
    description: "Implementaciones de clase mundial diseñadas para potenciar la competitividad y el control operativo de su organización.",
    icon: <Cloud className="w-8 h-8 text-primary" />,
  },
  {
    title: "Desarrollo de Alto Rendimiento",
    description: "Ingeniería de software con precisión técnica absoluta, garantizando solidez y escalabilidad en cada línea de código.",
    icon: <Zap className="w-8 h-8 text-primary" />,
  },
  {
    title: "Arquitecturas Web Next-Gen",
    description: "Transformamos la complejidad técnica en ventajas competitivas medibles mediante soluciones de vanguardia.",
    icon: <Server className="w-8 h-8 text-primary" />,
  },
  {
    title: "Consultoría Estratégica",
    description: "Diseño de ecosistemas digitales robustos alineados con su tesis de negocio, evitando herramientas aisladas.",
    icon: <ShieldCheck className="w-8 h-8 text-primary" />,
  }
];

const METHODOLOGY = [
  { 
    step: "01", 
    title: "Precisión Estructural", 
    description: "Garantizamos la solidez de su arquitectura de nube y estrategia de negocio. Construimos ecosistemas, no parches." 
  },
  { 
    step: "02", 
    title: "Agilidad Estratégica", 
    description: "Eliminamos la burocracia. Respondemos con la celeridad que el mercado exige para generar resultados inmediatos." 
  },
  { 
    step: "03", 
    title: "Transparencia Radical", 
    description: "Honestidad técnica absoluta. Si una innovación no beneficia su modelo de negocio, se lo diremos para proteger su inversión." 
  },
  { 
    step: "04", 
    title: "Sinergia de Talento", 
    description: "Unidad de ejecución que integra expertos en Salesforce y desarrollo de alto rendimiento para su visión 2030." 
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    nombre: '',
    puesto: '',
    empresa: '',
    email: '',
    telefono: '',
    mensaje: ''
  });
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setFormStatus('success');
        // If the backend returns a WhatsApp URL, we could use it
        if (data.whatsappUrl) {
          console.log("WhatsApp URL received:", data.whatsappUrl);
          // Optional: Open WhatsApp automatically after a short delay
          // setTimeout(() => window.open(data.whatsappUrl, '_blank'), 1500);
        }
        setFormData({ nombre: '', puesto: '', empresa: '', email: '', telefono: '', mensaje: '' });
      } else {
        setFormStatus('error');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setFormStatus('error');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-primary/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-soft/80 backdrop-blur-md border-b border-dark-base/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-2xl font-black tracking-tighter text-dark-deep">
            QUADRA<span className="text-primary">.</span>
            <span className="font-light text-dark-base/60 ml-1">Tech Cloud</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#servicios" className="text-sm font-medium hover:text-primary transition-colors">Servicios</a>
            <a href="#metodologia" className="text-sm font-medium hover:text-primary transition-colors">Metodología</a>
            <a href="#contacto" className="bg-dark-deep text-soft px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-primary transition-all">
              Empezar ahora
            </a>
          </div>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-soft pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-center">
              <a href="#servicios" onClick={() => setIsMenuOpen(false)} className="text-2xl font-bold">Servicios</a>
              <a href="#metodologia" onClick={() => setIsMenuOpen(false)} className="text-2xl font-bold">Metodología</a>
              <a href="#contacto" onClick={() => setIsMenuOpen(false)} className="text-2xl font-bold text-primary">Contacto</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="pt-40 pb-20 px-6 overflow-hidden relative">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-6 border border-primary/20">
                <Lock className="w-3 h-3" /> Arquitectura de Soluciones Senior
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-dark-deep leading-[1.1] mb-8 tracking-tighter">
                Potenciamos su <span className="text-primary italic">Competitividad</span> Digital.
              </h1>
              <p className="text-xl text-dark-base/70 mb-10 max-w-lg leading-relaxed">
                Diseñamos ecosistemas robustos con precisión técnica y agilidad estratégica. Somos el socio estratégico para empresas líderes con visión hacia el 2030.
              </p>
              <div className="flex flex-wrap gap-4">
                <motion.a 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="#contacto" 
                  className="bg-accent text-dark-deep px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:shadow-xl hover:shadow-accent/30 transition-all"
                >
                  Agendar Consultoría Estratégica <ArrowRight className="w-5 h-5" />
                </motion.a>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 0 }}
              animate={{ opacity: 1, scale: 1, y: [0, -15, 0] }}
              transition={{ 
                duration: 1, 
                delay: 0.2,
                y: {
                  duration: 4,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut"
                }
              }}
              className="relative"
            >
              {/* Tech Stack Visual Grid */}
              <div className="aspect-square grid grid-cols-2 gap-4 p-4 bg-dark-base/30 backdrop-blur-sm rounded-[40px] rotate-3 relative z-10 shadow-2xl border border-soft/10">
                <div className="bg-primary/20 rounded-2xl flex items-center justify-center border border-primary/30 group hover:bg-primary/40 transition-colors">
                  <Cloud className="w-12 h-12 text-accent" />
                </div>
                <div className="bg-dark-deep/40 rounded-2xl flex items-center justify-center border border-soft/10 group hover:bg-dark-deep/60 transition-colors">
                  <Zap className="w-12 h-12 text-primary" />
                </div>
                <div className="bg-dark-deep/40 rounded-2xl flex items-center justify-center border border-soft/10 group hover:bg-dark-deep/60 transition-colors">
                  <BarChart3 className="w-12 h-12 text-soft/60" />
                </div>
                <div className="bg-accent/10 rounded-2xl flex items-center justify-center border border-accent/20 group hover:bg-accent/20 transition-colors">
                  <Globe className="w-12 h-12 text-accent" />
                </div>
                
                {/* Center Floating Element */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-24 h-24 bg-soft text-dark-base rounded-3xl flex items-center justify-center shadow-[0_0_50px_rgba(125,53,202,0.5)] border border-white/20 -rotate-6">
                    <ShieldCheck className="w-12 h-12" />
                  </div>
                </div>
              </div>

              {/* Decorative Blur Orbs */}
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-accent/20 rounded-full blur-3xl -z-10" />
              <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-primary/20 rounded-full blur-3xl -z-10" />
              
              {/* Floating Labels */}
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -right-4 top-1/4 bg-dark-deep/80 backdrop-blur-md border border-soft/10 px-4 py-2 rounded-full text-[10px] font-bold tracking-widest uppercase text-accent z-20 shadow-xl"
              >
                Salesforce Expert
              </motion.div>
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, delay: 1, repeat: Infinity }}
                className="absolute -left-8 bottom-1/4 bg-dark-deep/80 backdrop-blur-md border border-soft/10 px-4 py-2 rounded-full text-[10px] font-bold tracking-widest uppercase text-primary z-20 shadow-xl"
              >
                Cloud Strategy
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Services Section */}
        <section id="servicios" className="py-32 bg-dark-deep text-soft relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(125,53,202,0.1),transparent_70%)]" />
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-24"
            >
              <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">Nuestros Servicios</h2>
              <div className="w-20 h-1.5 bg-accent mx-auto rounded-full" />
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {SERVICES.map((service, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -10, backgroundColor: "rgba(50, 30, 100, 0.8)" }}
                  className="bg-dark-base/50 backdrop-blur-sm p-8 rounded-3xl border border-soft/5 hover:border-primary/50 transition-all group cursor-default"
                >
                  <div className="mb-6 p-4 bg-soft/5 rounded-2xl inline-block group-hover:bg-primary/20 transition-colors group-hover:scale-110 duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-4 group-hover:text-accent transition-colors">{service.title}</h3>
                  <p className="text-soft/60 leading-relaxed text-sm">
                    {service.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Trust/Methodology Section */}
        <section id="metodologia" className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-24 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-4xl md:text-5xl font-black text-dark-deep mb-8 tracking-tight">
                  La Base <span className="text-primary italic">Estructural</span> de Latinoamérica
                </h2>
                <p className="text-lg text-dark-base/70 mb-12 leading-relaxed">
                  Somos QUADRA porque somos el cimiento sobre el cual se construyen las empresas líderes de la región con visión hacia el 2030.
                </p>
                
                <div className="space-y-10">
                  {METHODOLOGY.map((item, idx) => (
                    <motion.div 
                      key={idx} 
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex gap-6 group"
                    >
                      <div className="text-4xl font-black text-primary/10 group-hover:text-primary/30 transition-colors duration-300">{item.step}</div>
                      <div>
                        <h4 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{item.title}</h4>
                        <p className="text-dark-base/60 leading-relaxed">{item.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white border border-dark-base/5 p-12 rounded-[48px] shadow-2xl relative"
              >
                <div className="absolute -top-6 -left-6 w-24 h-24 bg-accent/10 rounded-full blur-2xl" />
                <div className="flex items-center gap-4 mb-10">
                  <div className="w-14 h-14 bg-accent rounded-2xl flex items-center justify-center shadow-lg shadow-accent/20 rotate-3">
                    <CheckCircle2 className="text-dark-deep w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-black text-dark-deep">Garantía QUADRA</h3>
                </div>
                <ul className="space-y-8">
                  {[
                    "Disponibilidad del 99.99% garantizada por SLA y monitoreo proactivo.",
                    "Privacidad de datos y ciberseguridad bajo estándares internacionales.",
                    "Implementación de Inteligencia Artificial responsable y sostenible."
                  ].map((text, i) => (
                    <motion.li 
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.2 }}
                      className="flex items-start gap-5"
                    >
                      <div className="mt-1.5 w-2.5 h-2.5 bg-primary rounded-full shrink-0 shadow-[0_0_10px_rgba(125,53,202,0.5)]" />
                      <p className="font-semibold text-dark-base/80 leading-snug">{text}</p>
                    </motion.li>
                  ))}
                </ul>
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  className="mt-14 p-8 bg-dark-deep rounded-3xl text-soft shadow-xl relative overflow-hidden group"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-primary/20 transition-colors" />
                  <p className="italic text-lg mb-6 relative z-10 leading-relaxed">"QUADRA transformó nuestra infraestructura en tiempo récord. Su enfoque en seguridad nos dio la tranquilidad que necesitábamos."</p>
                  <div className="font-bold text-accent relative z-10">— Director de IT, Fintech Global</div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Contact Form Section */}
        <section id="contacto" className="py-32 px-6 bg-soft relative overflow-hidden">
          <div className="max-w-4xl mx-auto relative z-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-20"
            >
              <h2 className="text-4xl md:text-5xl font-black text-dark-deep mb-6 tracking-tight">Inicie su Transformación</h2>
              <p className="text-dark-base/70 text-lg max-w-2xl mx-auto">Un Consultor Estratégico Senior evaluará su caso para proponer una solución pragmática y orientada a resultados.</p>
            </motion.div>

            <motion.form 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              onSubmit={handleSubmit} 
              className="bg-white p-8 md:p-16 rounded-[48px] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border border-dark-base/5"
            >
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                {[
                  { label: "Nombre Completo", name: "nombre", type: "text", placeholder: "Ej. Juan Pérez" },
                  { label: "Puesto o Cargo", name: "puesto", type: "text", placeholder: "Ej. Director de Tecnología" },
                  { label: "Empresa", name: "empresa", type: "text", placeholder: "Nombre de su organización" },
                  { label: "Correo Corporativo", name: "email", type: "email", placeholder: "juan@empresa.com" }
                ].map((field) => (
                  <div key={field.name} className="space-y-3">
                    <label className="text-xs font-bold uppercase tracking-widest text-dark-base/40 ml-1">{field.label}</label>
                    <input 
                      required
                      type={field.type} 
                      name={field.name}
                      value={formData[field.name as keyof typeof formData]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      className="w-full px-6 py-4 bg-soft/50 rounded-2xl border-2 border-transparent focus:border-primary/20 focus:bg-white focus:ring-4 focus:ring-primary/5 outline-none transition-all duration-300"
                    />
                  </div>
                ))}
                <div className="space-y-3 md:col-span-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-dark-base/40 ml-1">Número de Contacto</label>
                  <input 
                    required
                    type="tel" 
                    name="telefono"
                    value={formData.telefono}
                    onChange={handleChange}
                    placeholder="+52 55 1234 5678"
                    className="w-full px-6 py-4 bg-soft/50 rounded-2xl border-2 border-transparent focus:border-primary/20 focus:bg-white focus:ring-4 focus:ring-primary/5 outline-none transition-all duration-300"
                  />
                </div>
              </div>
              <div className="space-y-3 mb-12">
                <label className="text-xs font-bold uppercase tracking-widest text-dark-base/40 ml-1">Mensaje</label>
                <textarea 
                  required
                  rows={4}
                  name="mensaje"
                  value={formData.mensaje}
                  onChange={handleChange}
                  placeholder="Cuéntanos brevemente sobre tus necesidades..."
                  className="w-full px-6 py-4 bg-soft/50 rounded-2xl border-2 border-transparent focus:border-primary/20 focus:bg-white focus:ring-4 focus:ring-primary/5 outline-none transition-all resize-none duration-300"
                />
              </div>

              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={formStatus === 'sending'}
                className={`w-full py-6 rounded-2xl font-black text-xl flex flex-col items-center justify-center gap-1 transition-all shadow-xl ${
                  formStatus === 'success' ? 'bg-accent text-dark-deep shadow-accent/20' : 
                  formStatus === 'error' ? 'bg-red-500 text-white' :
                  'bg-primary text-soft hover:bg-dark-base shadow-primary/20'
                }`}
              >
                {formStatus === 'idle' && <div className="flex items-center gap-3"><Send className="w-6 h-6" /> Enviar Mensaje</div>}
                {formStatus === 'sending' && <div className="w-8 h-8 border-3 border-soft border-t-transparent rounded-full animate-spin" />}
                {formStatus === 'success' && (
                  <div className="flex flex-col items-center gap-4">
                    <div className="flex items-center gap-3"><CheckCircle2 className="w-6 h-6" /> ¡Mensaje Enviado!</div>
                    <div className="flex flex-col items-center gap-2">
                      <span className="text-[10px] uppercase tracking-widest font-bold opacity-70">Confirmación vía WhatsApp enviada</span>
                      <a 
                        href={`https://wa.me/525512345678?text=Hola, acabo de enviar un lead desde la web.`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-bold underline hover:text-dark-deep transition-colors"
                      >
                        ¿No recibiste el mensaje? Chatea ahora
                      </a>
                    </div>
                  </div>
                )}
                {formStatus === 'error' && <>Reintentar Envío</>}
              </motion.button>
            </motion.form>
          </div>
          
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-0" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] -z-0" />
        </section>

        {/* Ethical Commitment Section */}
        <section className="py-32 bg-dark-base text-soft/80 border-t border-soft/5 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5" />
          <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
            <motion.h3 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-3xl font-black text-soft mb-16 tracking-tight"
            >
              Compromiso Ético y Responsabilidad
            </motion.h3>
            <div className="grid md:grid-cols-3 gap-16">
              {[
                { icon: <ShieldCheck className="w-12 h-12 text-accent" />, title: "Privacidad de Datos", desc: "Protegemos la integridad de su información bajo los más estrictos marcos regulatorios internacionales." },
                { icon: <Zap className="w-12 h-12 text-accent" />, title: "IA Responsable", desc: "Promovemos el uso de Inteligencia Artificial ética, transparente y orientada a la sostenibilidad del negocio." },
                { icon: <CheckCircle2 className="w-12 h-12 text-accent" />, title: "Integridad Técnica", desc: "Nuestra lealtad reside en su éxito. Solo sugerimos innovaciones que generen valor real y medible." }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="space-y-6 group"
                >
                  <div className="mx-auto w-20 h-20 bg-soft/5 rounded-3xl flex items-center justify-center group-hover:bg-accent/10 transition-colors duration-500 group-hover:rotate-6">
                    {item.icon}
                  </div>
                  <h4 className="text-xl font-bold text-soft group-hover:text-accent transition-colors">{item.title}</h4>
                  <p className="text-sm leading-relaxed text-soft/50">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-dark-deep text-soft py-16 px-6 border-t border-soft/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="text-2xl font-black tracking-tighter">
            QUADRA<span className="text-primary">.</span>
          </div>
          <div className="flex gap-10 text-sm font-bold text-soft/40">
            <a href="/aviso-de-privacidad.html" target="_blank" className="hover:text-accent transition-colors uppercase tracking-widest">Privacidad</a>
            <a href="#" className="hover:text-accent transition-colors uppercase tracking-widest">Términos</a>
            <a href="#" className="hover:text-accent transition-colors uppercase tracking-widest">LinkedIn</a>
          </div>
          <div className="text-center md:text-right">
            <div className="text-sm text-soft/40 font-medium">
              © 2026 QUADRA Tech Cloud S.A.S. Todos los derechos reservados.
            </div>
            <div className="text-[10px] text-soft/20 mt-2 uppercase tracking-[0.3em] font-black">
              QUADRA Tech Cloud S.A.S
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/5215516463181" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 bg-accent text-dark-deep p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center gap-2 group"
      >
        <MessageCircle className="w-8 h-8" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 font-bold whitespace-nowrap">
          Chatea con nosotros
        </span>
      </a>
    </div>
  );
}

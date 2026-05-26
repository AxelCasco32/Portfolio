import { useEffect, useRef } from 'react'
import { motion, useAnimation, useInView } from 'framer-motion'
import { Code2, Server, Database, Github, Linkedin, Mail, ArrowRight, Terminal } from 'lucide-react'
import './Hero.css'
import profilePhoto from '../assets/perfil.png'

function Hero() {
  const heroRef = useRef(null)
  const vantaRef = useRef(null)
  const controls = useAnimation()
  const isInView = useInView(heroRef, { once: true, amount: 0.3 })

  // Configuración de Vanta con colores que combinan con camisa celeste
  useEffect(() => {
    const vantaEffect = VANTA.WAVES({
      el: vantaRef.current,
      mouseControls: true,
      touchControls: true,
      gyroControls: false,
      minHeight: 200.00,
      minWidth: 200.00,
      scale: 1.00,
      scaleMobile: 1.00,
      color: 0x3b82f6,        // Azul brillante (combina con camisa celeste)
      backgroundColor: 0x0f172a, // Azul marino oscuro
      shininess: 70.00,       // Más brillo
      waveHeight: 25.00,
      waveSpeed: 0.85,
      zoom: 0.78
    })

    return () => {
      if (vantaEffect) vantaEffect.destroy()
    }
  }, [])

  useEffect(() => {
    if (isInView) {
      controls.start('visible')
    }
  }, [isInView, controls])

  // Variantes de animación
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  }

  // Logos giratorios alrededor de la imagen
  const floatingLogos = [
    { Icon: Code2, label: "MERN", color: "#3b82f6", angle: 0, delay: 0 },
    { Icon: Server, label: "Infra", color: "#06b6d4", angle: 120, delay: 0.5 },
    { Icon: Database, label: "MongoDB", color: "#8b5cf6", angle: 240, delay: 1 }
  ]

  return (
    <section ref={vantaRef} className="hero">
      <div className="hero-overlay">
        <motion.div 
          className="hero-container"
          variants={containerVariants}
          initial="hidden"
          animate={controls}
          ref={heroRef}
        >
          <div className="hero-grid">
            
            {/* Columna izquierda - Contenido textual */}
            <div className="hero-left">
              <motion.div variants={itemVariants} className="hero-eyebrow">
                <span className="eyebrow-line"></span>
                <span className="eyebrow-text">HOLA, SOY</span>
              </motion.div>

              <motion.h1 variants={itemVariants} className="hero-name">
                <span className="name-first">Axel</span>
                <br />
                <span className="name-last gradient-text">Casco</span>
              </motion.h1>

              <motion.div variants={itemVariants} className="hero-role">
                <span className="role-badge">
                  <Terminal className="role-icon" size={14} />
                  Python Dev
                </span>
                <span className="role-separator">|</span>
                <span className="role-text">Soporte IT & Infraestructura · Hospital Gandulfo</span>
              </motion.div>

              <motion.p variants={itemVariants} className="hero-description">
                Desarrollo aplicaciones web completas con el stack MERN y Python, mientras mantengo
                la infraestructura tecnológica del hospital con MikroTik y Linux.
              </motion.p>

              <motion.div variants={itemVariants} className="hero-stats">
                {[
                  { value: "3+", label: "AÑOS EXP." },
                  { value: "20+", label: "PROYECTOS" },
                  { value: "7+", label: "TECNOLOGÍAS" }
                ].map((stat, i) => (
                  <div key={i} className="stat-item">
                    <motion.span 
                      className="stat-number"
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.8 + i * 0.1 }}
                    >
                      {stat.value}
                    </motion.span>
                    <span className="stat-label">{stat.label}</span>
                  </div>
                ))}
              </motion.div>

              <motion.div variants={itemVariants} className="hero-tech">
                {['MongoDB', 'Express.js', 'React', 'Node.js', 'Python', 'MikroTik', 'Linux'].map((tech, i) => (
                  <motion.span 
                    key={tech}
                    className="tech-badge"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.9 + i * 0.05 }}
                    whileHover={{ scale: 1.08, y: -2 }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </motion.div>

              <motion.div variants={itemVariants} className="hero-buttons">
                <motion.a 
                  href="#projects" 
                  className="btn-primary"
                  whileHover={{ scale: 1.05, y: -3 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Ver Proyectos <ArrowRight size={16} className="btn-icon" />
                </motion.a>
                <motion.a 
                  href="#contact" 
                  className="btn-secondary"
                  whileHover={{ scale: 1.05, y: -3 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Mail size={16} /> Contacto
                </motion.a>
              </motion.div>

              {/* Redes sociales */}
              <motion.div variants={itemVariants} className="hero-social">
                {[
                  { Icon: Github, label: "GitHub", url: "https://github.com/tuusuario" },
                  { Icon: Linkedin, label: "LinkedIn", url: "https://linkedin.com/in/tuusuario" },
                  { Icon: Mail, label: "Email", url: "mailto:axel.casco@email.com" }
                ].map(({ Icon, label, url }, i) => (
                  <motion.a
                    key={label}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    aria-label={label}
                    whileHover={{ y: -3, scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.1 + i * 0.1 }}
                  >
                    <Icon size={18} />
                  </motion.a>
                ))}
              </motion.div>
            </div>

            {/* Columna derecha - Foto con logos giratorios */}
            <motion.div 
              className="hero-right"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              <div className="photo-container">
                
                {/* Anillos giratorios base */}
                <motion.div 
                  className="orbital-ring ring-1"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                />
                <motion.div 
                  className="orbital-ring ring-2"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                />
                
                {/* Logos giratorios en órbita */}
                {floatingLogos.map(({ Icon, label, color, angle, delay }) => (
                  <motion.div
                    key={label}
                    className="orbital-logo"
                    style={{
                      '--angle': `${angle}deg`,
                      '--color': color
                    }}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ 
                      opacity: 1, 
                      scale: 1,
                      rotate: [0, 360]
                    }}
                    transition={{ 
                      opacity: { delay, duration: 0.5 },
                      scale: { delay, duration: 0.5, type: "spring" },
                      rotate: { duration: 12, repeat: Infinity, ease: "linear", delay }
                    }}
                    whileHover={{ scale: 1.3, rotate: 0 }}
                  >
                    <div className="logo-wrapper" style={{ borderColor: color }}>
                      <Icon size={24} color={color} />
                    </div>
                    <span className="logo-label">{label}</span>
                  </motion.div>
                ))}

                {/* Anillos pulsantes */}
                <motion.div 
                  className="pulse-ring"
                  animate={{ 
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 0.1, 0.5]
                  }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div 
                  className="pulse-ring pulse-ring-2"
                  animate={{ 
                    scale: [1, 1.4, 1],
                    opacity: [0.3, 0, 0.3]
                  }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                />

                {/* Foto de perfil */}
                <motion.div 
                  className="photo-wrapper"
                  animate={{ 
                    y: [0, -12, 0],
                  }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <motion.img 
                    src={profilePhoto}
                    alt="Axel Casco"
                    className="profile-photo"
                    initial={{ scale: 0.8, opacity: 0, rotateY: 180 }}
                    animate={{ scale: 1, opacity: 1, rotateY: 0 }}
                    transition={{ duration: 1, delay: 0.6, type: "spring" }}
                    whileHover={{ scale: 1.03 }}
                  />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
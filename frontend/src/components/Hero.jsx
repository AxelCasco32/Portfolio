import { useEffect, useRef } from 'react'
import { Code2, Server, Database, Github, Linkedin, Mail, ArrowRight, Terminal } from 'lucide-react'
import './Hero.css'
import profilePhoto from '../assets/perfil.png'

function Hero() {
  const vantaRef = useRef(null)
  const vantaEffect = useRef(null)

  useEffect(() => {
    if (!vantaEffect.current && vantaRef.current && window.VANTA) {
      vantaEffect.current = window.VANTA.WAVES({
        el: vantaRef.current,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        color: 0x3b82f6,
        backgroundColor: 0x0f172a,
        shininess: 55,
        waveHeight: 18,
        waveSpeed: 0.7,
        zoom: 0.8
      })
    }
    
    return () => {
      if (vantaEffect.current) {
        vantaEffect.current.destroy()
        vantaEffect.current = null
      }
    }
  }, [])

  return (
    <div className="hero">
      <div ref={vantaRef} className="vanta-container" />
      <div className="hero-overlay" />
      
      <div className="hero-container">
        <div className="hero-grid">
          
          {/* Columna izquierda - Texto */}
          <div className="hero-left">
            <div className="hero-eyebrow">
              <span className="eyebrow-line"></span>
              <span className="eyebrow-text">HOLA, SOY</span>
            </div>
            
            <h1 className="hero-name">
              <span className="name-first">Axel</span>
              <br />
              <span className="name-last">Casco</span>
            </h1>
            
            <div className="hero-role">
              <span className="role-badge">
                <Terminal size={14} /> Python Dev
              </span>
              <span className="role-separator">|</span>
              <span className="role-text">Soporte IT & Infraestructura · Hospital Gandulfo</span>
            </div>
            
            <p className="hero-description">
              Desarrollo aplicaciones web completas con el stack MERN y Python, mientras mantengo
              la infraestructura tecnológica del hospital con MikroTik y Linux.
            </p>
            
            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">3+</span>
                <span className="stat-label">AÑOS EXP.</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <span className="stat-number">20+</span>
                <span className="stat-label">PROYECTOS</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <span className="stat-number">7+</span>
                <span className="stat-label">TECNOLOGÍAS</span>
              </div>
            </div>
            
            <div className="hero-tech">
              {['MongoDB', 'Express.js', 'React', 'Node.js', 'Python', 'MikroTik', 'Linux'].map(tech => (
                <span key={tech} className="tech-badge">{tech}</span>
              ))}
            </div>
            
            <div className="hero-buttons">
              <a href="#projects" className="btn-primary">
                Ver Proyectos <ArrowRight size={16} className="btn-icon" />
              </a>
              <a href="#contact" className="btn-secondary">
                <Mail size={16} /> Contacto
              </a>
            </div>
            
            <div className="hero-social">
              <a href="#" className="social-link"><Github size={18} /></a>
              <a href="#" className="social-link"><Linkedin size={18} /></a>
              <a href="#" className="social-link"><Mail size={18} /></a>
            </div>
          </div>
          
          {/* Columna derecha - SOLO LA FOTO */}
          <div className="hero-right">
            <img 
              src={profilePhoto} 
              alt="Axel Casco" 
              className="profile-photo"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero
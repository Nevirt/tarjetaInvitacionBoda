'use client'

import { motion, useScroll, useTransform, useSpring, useMotionValue, AnimatePresence } from 'framer-motion'
import { invitacionConfig } from '../config/invitacion'
import MusicPlayer from './MusicPlayer'
import Image from 'next/image'
import { memo, useEffect, useState } from 'react'
import FloatingBubbles from './FloatingBubbles'
import EtherealBackground from './EtherealBackground'
import PetalExplosion from './PetalExplosion'

function Hero() {
  const config = invitacionConfig
  const [isStarted, setIsStarted] = useState(false)
  const [isExploding, setIsExploding] = useState(false)

  const handleStart = () => {
    setIsExploding(true)
    setTimeout(() => {
      setIsStarted(true)
    }, 800) // Delay to let explosion happen before reveal
  }

  // Bloquear scroll hasta abrir invitación
  useEffect(() => {
    if (!isStarted) {
      document.body.style.overflow = 'hidden'
      document.body.style.height = '100vh'
    } else {
      document.body.style.overflow = ''
      document.body.style.height = ''
    }
    return () => {
      document.body.style.overflow = ''
      document.body.style.height = ''
    }
  }, [isStarted])

  // Parallax Logic
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  // Suavizar el movimiento del mouse
  const springConfig = { damping: 25, stiffness: 70 }
  const mouseXSpring = useSpring(mouseX, springConfig)
  const mouseYSpring = useSpring(mouseY, springConfig)

  // Transformaciones parallax para diferentes capas (flores)
  const x1 = useTransform(mouseXSpring, [-0.5, 0.5], [-25, 25])
  const y1 = useTransform(mouseYSpring, [-0.5, 0.5], [-25, 25])

  const x2 = useTransform(mouseXSpring, [-0.5, 0.5], [15, -15])
  const y2 = useTransform(mouseYSpring, [-0.5, 0.5], [15, -15])

  const x3 = useTransform(mouseXSpring, [-0.5, 0.5], [-35, 35])
  const y3 = useTransform(mouseYSpring, [-0.5, 0.5], [-15, 15])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window
      // Normalizar coordenadas a rango [-0.5, 0.5]
      const x = (e.clientX / innerWidth) - 0.5
      const y = (e.clientY / innerHeight) - 0.5

      mouseX.set(x)
      mouseY.set(y)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY])

  // Formatear fecha y hora
  const eventDate = new Date(config.eventDateTime)
  const dayNames = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado']
  const monthNames = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']

  const dayName = dayNames[eventDate.getDay()]
  const day = eventDate.getDate()
  const month = monthNames[eventDate.getMonth()]
  const year = eventDate.getFullYear()
  const hours = eventDate.getHours().toString().padStart(2, '0')
  const minutes = eventDate.getMinutes().toString().padStart(2, '0')

  return (
    <div className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">

      {/* Efecto de burbujas/humo etéreo de fondo */}
      <FloatingBubbles />

      {/* Fondo Etéreo Premium (Reemplaza al Geométrico) */}
      <EtherealBackground />

      {/* FLORES ANIMADAS DE FONDO - Diseño Aesthetic Premium */}

      {/* Flor 1: Esquina superior izquierda - EXTRA GRANDE como marco decorativo */}
      <motion.div
        className="absolute -top-20 -left-20 sm:-top-32 sm:-left-32 md:-top-48 md:-left-48 lg:-top-56 lg:-left-56 pointer-events-none z-[30]"
        initial={{ opacity: 0, x: -150, y: -100, rotate: -20 }}
        style={{ x: x1, y: y1 }}
        animate={{
          opacity: isStarted ? 1 : 0,
          rotate: 0,
        }}
        transition={{
          duration: 1.2,
          ease: 'easeOut',
          opacity: { duration: 0.8 }
        }}
      >
        <motion.div
          className="relative w-[470px] h-[470px] sm:w-[630px] sm:h-[630px] md:w-[850px] md:h-[850px] lg:w-[1050px] lg:h-[1050px]"
          animate={{
            y: [0, -15, 0],
            rotate: [0, 2, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            willChange: 'transform',
            transform: 'translate3d(0, 0, 0)',
          }}
        >
          <Image
            src="/hero-flower-1.png"
            alt="Flor decorativa"
            fill
            className="object-contain"
            style={{
              opacity: 1,
              filter: 'drop-shadow(0 12px 35px rgba(0,0,0,0.12))',
              willChange: 'transform',
            }}
            priority
            unoptimized
          />
        </motion.div>
      </motion.div>

      {/* Flor 2: Esquina inferior izquierda - Rama dorada elegante (volteada) */}
      <motion.div
        className="absolute -bottom-12 -left-12 sm:-bottom-16 sm:-left-16 md:-bottom-32 md:-left-32 lg:-bottom-40 lg:-left-40 pointer-events-none z-[30]"
        initial={{ opacity: 0, x: -120, y: 80, rotate: -18 }}
        style={{ x: x2, y: y2 }}
        animate={{
          opacity: isStarted ? 1 : 0,
          rotate: 0,
        }}
        transition={{
          duration: 1.2,
          delay: 0.2,
          ease: 'easeOut',
          opacity: { duration: 0.8 }
        }}
      >
        <motion.div
          className="relative w-[300px] h-[300px] sm:w-[420px] sm:h-[420px] md:w-[580px] md:h-[580px] lg:w-[750px] lg:h-[750px]"
          animate={{
            y: [0, 18, 0],
            rotate: [0, 4, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            willChange: 'transform',
            transform: 'translate3d(0, 0, 0)',
          }}
        >
          <Image
            src="/hero-flower-2.png"
            alt="Rama decorativa"
            fill
            className="object-contain transform scale-x-[-1]"
            style={{
              opacity: 1,
              filter: 'drop-shadow(0 10px 30px rgba(198,167,94,0.18))',
              willChange: 'transform',
            }}
            priority
            unoptimized
          />
        </motion.div>
      </motion.div>

      {/* Flor 3: Esquina superior derecha - Composición floral aesthetic */}
      <motion.div
        className="absolute -top-16 -right-16 sm:-top-24 sm:-right-24 md:-top-40 md:-right-40 lg:-top-48 lg:-right-48 pointer-events-none z-[30]"
        initial={{ opacity: 0, x: 150, y: -80, rotate: 20, scale: 0.7 }}
        style={{ x: x3, y: y3 }}
        animate={{
          opacity: isStarted ? 1 : 0,
          rotate: 0,
          scale: 1,
        }}
        transition={{
          duration: 1.2,
          delay: 0.3,
          ease: 'easeOut',
          opacity: { duration: 0.8 }
        }}
      >
        <motion.div
          className="relative w-[360px] h-[360px] sm:w-[520px] sm:h-[520px] md:w-[750px] md:h-[750px] lg:w-[900px] lg:h-[900px]"
          animate={{
            y: [0, -10, 0],
            rotate: [0, -3, 0],
            scale: [1, 1.03, 1],
          }}
          transition={{
            duration: 11,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            willChange: 'transform',
            transform: 'translate3d(0, 0, 0)',
          }}
        >
          <Image
            src="/hero-flower-3.png"
            alt="Flores decorativas"
            fill
            className="object-contain"
            style={{
              opacity: 1,
              filter: 'drop-shadow(0 10px 28px rgba(198,167,94,0.12))',
              willChange: 'transform',
            }}
            priority
            unoptimized
          />
        </motion.div>
      </motion.div>

      {/* Imagen division dorado */}
      <motion.div
        className="absolute -bottom-16 sm:-bottom-20 middle-center w-64 sm:w-80 md:w-96 lg:w-[30rem] z-10 pointer-events-none"
        initial={{ opacity: 0, y: 20 }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 1,
          delay: 2,
          ease: "easeOut"
        }}
      >
        <motion.div>
          <Image
            src="/golden-divider.png"
            alt=""
            width={320}
            height={320}
            className="w-full h-auto"
          />
        </motion.div>
      </motion.div>

      {/* Overlay sutil para mejorar legibilidad */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-white/5 to-white/20 z-[8]"></div>

      {/* Contenido principal - Capa superior con z-index alto */}
      <AnimatePresence>
        {isStarted && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="relative z-20 text-center px-4 sm:px-6 md:px-8 py-12 sm:py-16 md:py-20 max-w-5xl mx-auto w-full"
          >
            {/* Marco Poligonal (Hexágono Alargado) */}
            <motion.div
              className="absolute inset-0 sm:inset-4 md:inset-8 pointer-events-none"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
            >
              {/* Fondo con Clip Path y Backdrop Blur */}
              <div
                className="absolute inset-0 bg-white/40 backdrop-blur-sm -z-10"
                style={{
                  clipPath: 'polygon(50% 0%, 100% 10%, 100% 90%, 50% 100%, 0% 90%, 0% 10%)'
                }}
              />

              {/* SVG para los bordes dorados */}
              <svg className="absolute inset-0 w-full h-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="goldenGradientFrame" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{ stopColor: '#C6A75E', stopOpacity: 1 }} />
                    <stop offset="50%" style={{ stopColor: '#E7D7A5', stopOpacity: 1 }} />
                    <stop offset="100%" style={{ stopColor: '#8C6B2F', stopOpacity: 1 }} />
                  </linearGradient>
                  <filter id="glowFrame">
                    <feGaussianBlur stdDeviation="1" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Borde Exterior */}
                <motion.path
                  d="M50 0 L100 10 L100 90 L50 100 L0 90 L0 10 Z"
                  fill="none"
                  stroke="url(#goldenGradientFrame)"
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                  filter="url(#glowFrame)"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 2.5, delay: 0.9, ease: "easeInOut" }}
                />

                {/* Borde Interior (Doble línea) - Ajustado ligeramente hacia adentro */}
                <motion.path
                  d="M50 1.5 L98.5 11 L98.5 89 L50 98.5 L1.5 89 L1.5 11 Z"
                  fill="none"
                  stroke="url(#goldenGradientFrame)"
                  strokeWidth="0.8"
                  vectorEffect="non-scaling-stroke"
                  opacity="0.7"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.7 }}
                  transition={{ duration: 2.5, delay: 1.2, ease: "easeInOut" }}
                />
              </svg>

              {/* Decoraciones en las puntas (opcional, para reforzar el estilo premium) */}
              <motion.div
                className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-gold rotate-45"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 2 }}
              />
              <motion.div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-3 h-3 bg-gold rotate-45"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 2.1 }}
              />
            </motion.div>

            {/* Título Superior - SAVE THE DATE style */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.8 }}
              className="text-sm sm:text-base md:text-lg font-cinzel font-bold text-charcoal tracking-[0.3em] uppercase mb-4"
            >
              RESERVA LA FECHA
            </motion.div>

            {/* Subtítulo - for the wedding of style */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.8 }}
              className="text-xl sm:text-2xl md:text-3xl font-cormorant italic text-text-secondary mb-8 sm:mb-10 font-medium"
            >
              {config.eventTitle.toLowerCase()}
            </motion.div>

            {/* Nombre Principal - SHANAIAH style (Serif Display Uppercase) */}
            <motion.h1
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-cinzel text-charcoal mb-6 leading-tight golden-text-shadow px-2"
            >
              {config.honoreeName}
            </motion.h1>

            {/* Divisor Decorativo - and style */}
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ delay: 1.3, duration: 0.8 }}
              className="flex items-center justify-center gap-4 mb-8 sm:mb-10"
            >
              <div className="h-px w-12 sm:w-20 bg-gold/50"></div>
              <div className="font-script text-3xl text-gold">y</div> {/* Decorative & or y */}
              <div className="h-px w-12 sm:w-20 bg-gold/50"></div>
            </motion.div>

            {/* Fecha - SAT | 08 16 | 2026 style */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4, duration: 0.8 }}
              className="flex items-center justify-center gap-3 sm:gap-4 md:gap-6 mb-6 text-charcoal font-cinzel font-semibold tracking-widest text-sm sm:text-lg md:text-xl"
            >
              <span>{dayName.toUpperCase().substring(0, 3)}.</span>
              <span className="text-gold">|</span>
              <span>{month.toUpperCase().substring(0, 3)} • {day.toString().padStart(2, '0')}</span>
              <span className="text-gold">|</span>
              <span>{year}</span>
            </motion.div>

            {/* Ubicación - san francisco style */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.8 }}
              className="text-lg sm:text-xl md:text-2xl font-cormorant italic text-text-secondary mb-8 px-4"
            >
              {config.eventLocationName.toLowerCase()}
            </motion.div>

            {/* Footer - formal invitation to follow style */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.6, duration: 0.8 }}
              className="text-xs sm:text-sm font-sans tracking-widest uppercase text-text-secondary/80 mb-8"
            >
              celebración formal a continuación
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Overlay de Entrada Cinematic */}
      <AnimatePresence>
        {!isStarted && (
          <motion.div
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ivory/95 backdrop-blur-md"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 1.5, ease: "easeInOut", delay: 0.5 } }} // Keep visible for explosion
          >
            {/* Petal Explosion Effect */}
            <PetalExplosion isActive={isExploding} />

            {/* Golden Line Reveal Effect */}
            {isExploding && (
              <motion.div
                className="absolute top-1/2 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#C6A75E] to-transparent z-[70]"
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
              />
            )}

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-center relative z-10"
            >
              <div className="text-xl font-cinzel tracking-[0.3em] text-text-secondary mb-6 uppercase">
                Invitación Especial
              </div>
              <h1 className="text-6xl sm:text-8xl font-script text-text-primary mb-12 golden-glow">
                {config.honoreeName}
              </h1>

              <motion.button
                onClick={handleStart}
                whileHover={{ scale: 1.05, letterSpacing: "0.25em" }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-12 py-4 bg-transparent border border-gold text-charcoal font-cinzel tracking-[0.2em] uppercase text-sm overflow-hidden transition-all duration-300 hover:text-white hover:border-transparent"
              >
                <span className="relative z-10 transition-colors duration-300">Abrir Invitación</span>
                <div className="absolute inset-0 bg-gradient-to-r from-gold to-gold-dark transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left ease-out"></div>
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reproductor de música */}
      <MusicPlayer musicUrl={config.musicUrl} autoPlay={isStarted} />
    </div >
  )
}

// React.memo para optimización (OPTIMIZACIÓN ChatGPT #2)
export default memo(Hero)


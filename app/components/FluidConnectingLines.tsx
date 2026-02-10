"use client"

import { useRef } from 'react'
import { motion, useScroll, useTransform, useSpring, MotionValue } from 'framer-motion'

// Componente individual de línea con scroll y efecto orgánico
function AnimatedFluidLine({
    pathData,
    stroke,
    strokeWidth = 2,
    opacity = 0.6,
    scrollYProgress,
    scaleOffset = 1,
    className
}: {
    pathData: string
    stroke: string
    strokeWidth?: number
    opacity?: number
    scrollYProgress: MotionValue<number>
    scaleOffset?: number
    className?: string
}) {
    const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1])
    const smoothPathLength = useSpring(pathLength, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    })

    return (
        <motion.path
            className={className}
            d={pathData}
            stroke={stroke}
            strokeWidth={strokeWidth}
            fill="none"
            strokeLinecap="round"
            style={{
                pathLength: smoothPathLength,
                opacity,
                scaleX: scaleOffset
            }}
        />
    )
}

export default function FluidConnectingLines() {
    const containerRef = useRef<HTMLDivElement>(null)

    // Scroll tracking basado en el contenedor específico
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    })

    // Suavizamos el progreso para animación de turbulencia
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 50,
        damping: 20
    })

    // Animación de turbulencia: cambia mientras haces scroll para efecto "vivo"
    const baseFrequencyX = useTransform(smoothProgress, [0, 0.5, 1], ["0.008", "0.015", "0.012"])
    const baseFrequencyY = useTransform(smoothProgress, [0, 0.5, 1], ["0.012", "0.02", "0.015"])

    // Paths para crear el efecto de múltiples líneas entrelazadas
    // Línea principal izquierda (rosa)
    const roseMainPath = `M 600,180 
        C 550,280 480,380 400,480 
        S 280,680 250,780 
        S 220,980 240,1080 
        S 280,1280 300,1380 
        S 320,1580 310,1680 
        S 280,1880 320,1980 
        S 380,2180 420,2280 
        S 460,2480 480,2580 
        S 520,2780 540,2880 
        S 580,3080 600,3180`

    // Líneas secundarias rosa (offset para efecto de múltiples hebras)
    const roseSecondary1 = `M 590, 180 
        C 540, 280 470, 380 390, 480 
        S 270, 680 245, 780 
        S 215, 980 235, 1080 
        S 275, 1280 295, 1380 
        S 315, 1580 305, 1680 
        S 275, 1880 315, 1980 
        S 375, 2180 415, 2280 
        S 455, 2480 475, 2580 
        S 515, 2780 535, 2880 
        S 575, 3080 595, 3180`

    const roseSecondary2 = `M 610, 180 
        C 560, 280 490, 380 410, 480 
        S 290, 680 255, 780 
        S 225, 980 245, 1080 
        S 285, 1280 305, 1380 
        S 325, 1580 315, 1680 
        S 285, 1880 325, 1980 
        S 385, 2180 425, 2280 
        S 465, 2480 485, 2580 
        S 525, 2780 545, 2880 
        S 585, 3080 605, 3180`

    // Línea principal derecha (azul)
    const blueMainPath = `M 600, 180 
        C 650, 280 720, 380 800, 480 
        S 920, 680 950, 780 
        S 980, 980 960, 1080 
        S 920, 1280 900, 1380 
        S 880, 1580 890, 1680 
        S 920, 1880 880, 1980 
        S 820, 2180 780, 2280 
        S 740, 2480 720, 2580 
        S 680, 2780 660, 2880 
        S 620, 3080 600, 3180`

    // Líneas secundarias azul
    const blueSecondary1 = `M 590, 180 
        C 640, 280 710, 380 790, 480 
        S 910, 680 945, 780 
        S 975, 980 955, 1080 
        S 915, 1280 895, 1380 
        S 875, 1580 885, 1680 
        S 915, 1880 875, 1980 
        S 815, 2180 775, 2280 
        S 735, 2480 715, 2580 
        S 675, 2780 655, 2880 
        S 615, 3080 595, 3180`

    const blueSecondary2 = `M 610, 180 
        C 660, 280 730, 380 810, 480 
        S 930, 680 955, 780 
        S 985, 980 965, 1080 
        S 925, 1280 905, 1380 
        S 885, 1580 895, 1680 
        S 925, 1880 885, 1980 
        S 825, 2180 785, 2280 
        S 745, 2480 725, 2580 
        S 685, 2780 665, 2880 
        S 625, 3080 605, 3180`

    return (
        <motion.div
            ref={containerRef}
            className="absolute left-0 right-0 top-0 w-full h-full pointer-events-none"
            style={{ zIndex: 1 }}
        >
            <svg
                className="w-full h-full"
                viewBox="0 0 1200 4000"
                preserveAspectRatio="xMidYMid meet"
                style={{ position: 'absolute', top: 0, left: 0 }}
            >
                <defs>
                    {/* ===== FILTROS DE TURBULENCIA ORGÁNICA ===== */}

                    {/* Filtro de energía fluida para Rosa */}
                    <filter id="organic-energy-rose" x="-50%" y="-50%" width="200%" height="200%">
                        <motion.feTurbulence
                            type="fractalNoise"
                            baseFrequency={baseFrequencyX}
                            numOctaves={4}
                            seed={1}
                            result="noise"
                        />
                        <feDisplacementMap
                            in="SourceGraphic"
                            in2="noise"
                            scale={25}
                            xChannelSelector="R"
                            yChannelSelector="G"
                            result="displacement"
                        />
                        <feGaussianBlur stdDeviation="1.5" result="blur" />
                        <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="displacement" />
                        </feMerge>
                    </filter>

                    {/* Filtro de energía fluida para Azul */}
                    <filter id="organic-energy-blue" x="-50%" y="-50%" width="200%" height="200%">
                        <motion.feTurbulence
                            type="fractalNoise"
                            baseFrequency={baseFrequencyY}
                            numOctaves={4}
                            seed={2}
                            result="noise"
                        />
                        <feDisplacementMap
                            in="SourceGraphic"
                            in2="noise"
                            scale={25}
                            xChannelSelector="R"
                            yChannelSelector="G"
                            result="displacement"
                        />
                        <feGaussianBlur stdDeviation="1.5" result="blur" />
                        <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="displacement" />
                        </feMerge>
                    </filter>

                    {/* Glow suave para partículas */}
                    <filter id="soft-glow">
                        <feGaussianBlur stdDeviation="6" result="coloredBlur" />
                        <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>

                    {/* Gradientes ricos para las líneas */}
                    <linearGradient id="fluid-rose-main" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="rgba(251, 207, 232, 0.9)" />
                        <stop offset="25%" stopColor="rgba(251, 113, 133, 0.85)" />
                        <stop offset="50%" stopColor="rgba(244, 63, 94, 0.8)" />
                        <stop offset="75%" stopColor="rgba(219, 39, 119, 0.7)" />
                        <stop offset="100%" stopColor="rgba(190, 24, 93, 0.6)" />
                    </linearGradient>

                    <linearGradient id="fluid-rose-2" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="rgba(253, 164, 175, 0.7)" />
                        <stop offset="50%" stopColor="rgba(251, 113, 133, 0.6)" />
                        <stop offset="100%" stopColor="rgba(244, 63, 94, 0.5)" />
                    </linearGradient>

                    {/* Gradientes fluidos para azul */}
                    <linearGradient id="fluid-blue-main" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="rgba(186, 230, 253, 0)" />
                        <stop offset="20%" stopColor="rgba(147, 197, 253, 0.6)" />
                        <stop offset="50%" stopColor="rgba(96, 165, 250, 0.9)" />
                        <stop offset="80%" stopColor="rgba(59, 130, 246, 1)" />
                        <stop offset="100%" stopColor="rgba(37, 99, 235, 0.8)" />
                    </linearGradient>
                </defs>

                {/* ===== LÍNEAS ROSA CON EFECTO ORGÁNICO ===== */}
                <g filter="url(#organic-energy-rose)">
                    {/* Hebra principal */}
                    <AnimatedFluidLine
                        pathData={roseMainPath}
                        stroke="url(#fluid-rose-main)"
                        strokeWidth={4}
                        opacity={0.95}
                        scrollYProgress={scrollYProgress}
                    />
                    {/* Hebra fantasma 1 - más fina y con offset */}
                    <AnimatedFluidLine
                        pathData={roseSecondary1}
                        stroke="rgba(251, 113, 133, 0.4)"
                        strokeWidth={2}
                        opacity={0.5}
                        scrollYProgress={scrollYProgress}
                        scaleOffset={1.02}
                    />
                    {/* Hebra fantasma 2 - efecto de eco */}
                    <AnimatedFluidLine
                        pathData={roseSecondary2}
                        stroke="rgba(244, 63, 94, 0.3)"
                        strokeWidth={1.5}
                        opacity={0.4}
                        scrollYProgress={scrollYProgress}
                        scaleOffset={0.98}
                    />
                </g>

                {/* ===== LÍNEAS AZUL CON EFECTO ORGÁNICO ===== */}
                <g filter="url(#organic-energy-blue)">
                    {/* Hebra principal */}
                    <AnimatedFluidLine
                        pathData={blueMainPath}
                        stroke="url(#fluid-blue-main)"
                        strokeWidth={4}
                        opacity={0.95}
                        scrollYProgress={scrollYProgress}
                    />
                    {/* Hebra fantasma 1 */}
                    <AnimatedFluidLine
                        pathData={blueSecondary1}
                        stroke="rgba(96, 165, 250, 0.4)"
                        strokeWidth={2}
                        opacity={0.5}
                        scrollYProgress={scrollYProgress}
                        scaleOffset={1.02}
                    />
                    {/* Hebra fantasma 2 */}
                    <AnimatedFluidLine
                        pathData={blueSecondary2}
                        stroke="rgba(59, 130, 246, 0.3)"
                        strokeWidth={1.5}
                        opacity={0.4}
                        scrollYProgress={scrollYProgress}
                        scaleOffset={0.98}
                    />
                </g>

                {/* ===== PARTÍCULAS CON EFECTO BLOOM ===== */}
                {[...Array(12)].map((_, i) => (
                    <motion.circle
                        key={`rose-bloom-${i}`}
                        r="3"
                        fill={i % 2 === 0 ? "rgba(251, 113, 133, 0.8)" : "rgba(244, 63, 94, 0.6)"}
                        filter="url(#soft-glow)"
                        initial={{ opacity: 0 }}
                        animate={{
                            opacity: [0, 0.8, 0.6, 1, 0],
                            r: [2, 4, 3, 5, 2],
                        }}
                        transition={{
                            duration: 4 + (i * 0.3),
                            delay: i * 0.4,
                            repeat: Infinity,
                            repeatDelay: 1
                        }}
                    >
                        <animateMotion
                            dur={`${12 + i * 2}s`}
                            repeatCount="indefinite"
                            begin={`${i * 0.4}s`}
                            path={i % 3 === 0 ? roseMainPath : i % 3 === 1 ? roseSecondary1 : roseSecondary2}
                        />
                    </motion.circle>
                ))}

                {[...Array(12)].map((_, i) => (
                    <motion.circle
                        key={`blue-bloom-${i}`}
                        r="3"
                        fill={i % 2 === 0 ? "rgba(96, 165, 250, 0.8)" : "rgba(59, 130, 246, 0.6)"}
                        filter="url(#soft-glow)"
                        initial={{ opacity: 0 }}
                        animate={{
                            opacity: [0, 0.8, 0.6, 1, 0],
                            r: [2, 4, 3, 5, 2],
                        }}
                        transition={{
                            duration: 4 + (i * 0.3),
                            delay: i * 0.4,
                            repeat: Infinity,
                            repeatDelay: 1
                        }}
                    >
                        <animateMotion
                            dur={`${12 + i * 2}s`}
                            repeatCount="indefinite"
                            begin={`${i * 0.4}s`}
                            path={i % 3 === 0 ? blueMainPath : i % 3 === 1 ? blueSecondary1 : blueSecondary2}
                        />
                    </motion.circle>
                ))}

                {/* Punto de encuentro con efecto bloom */}
                <motion.circle
                    cx="600"
                    cy="3180"
                    r="12"
                    fill="rgba(255, 255, 255, 0.95)"
                    filter="url(#soft-glow)"
                    animate={{
                        opacity: [0.7, 1, 0.7],
                        r: [8, 14, 8],
                        scale: [0.95, 1.15, 0.95]
                    }}
                    transition={{
                        duration: 2.5,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
            </svg>
        </motion.div>
    )
}

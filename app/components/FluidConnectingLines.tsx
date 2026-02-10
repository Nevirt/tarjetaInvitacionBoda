"use client"

import { useRef } from 'react'
import { motion, useScroll, useTransform, useSpring, MotionValue } from 'framer-motion'

// Componente individual de línea con scroll
function AnimatedFluidLine({
    pathData,
    stroke,
    strokeWidth = 2,
    opacity = 0.6,
    scrollYProgress,
    className
}: {
    pathData: string
    stroke: string
    strokeWidth?: number
    opacity?: number
    scrollYProgress: MotionValue<number>
    className?: string
}) {
    // Transform scroll progress to pathLength (0 to 1)
    // Usando un rango más amplio para que siga mejor el scroll
    const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1])

    // Add spring physics for smoother animation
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
                opacity
            }}
        />
    )
}

export default function FluidConnectingLines() {
    const containerRef = useRef<HTMLDivElement>(null)

    // Scroll tracking basado en el contenedor específico
    // offset: cuando el START del elemento llega al END del viewport, comenzar
    // cuando el END del elemento llega al START del viewport, terminar
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    })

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
                    {/* Gradientes fluidos para rosa */}
                    <linearGradient id="fluid-rose-1" x1="0%" y1="0%" x2="0%" y2="100%">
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
                    <linearGradient id="fluid-blue-1" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="rgba(224, 242, 254, 0.9)" />
                        <stop offset="25%" stopColor="rgba(147, 197, 253, 0.85)" />
                        <stop offset="50%" stopColor="rgba(96, 165, 250, 0.8)" />
                        <stop offset="75%" stopColor="rgba(59, 130, 246, 0.7)" />
                        <stop offset="100%" stopColor="rgba(37, 99, 235, 0.6)" />
                    </linearGradient>

                    <linearGradient id="fluid-blue-2" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="rgba(186, 230, 253, 0.7)" />
                        <stop offset="50%" stopColor="rgba(96, 165, 250, 0.6)" />
                        <stop offset="100%" stopColor="rgba(59, 130, 246, 0.5)" />
                    </linearGradient>

                    {/* Glow ultra fuerte */}
                    <filter id="ultra-glow-rose">
                        <feGaussianBlur stdDeviation="8" result="coloredBlur" />
                        <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>

                    <filter id="ultra-glow-blue">
                        <feGaussianBlur stdDeviation="8" result="coloredBlur" />
                        <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>

                    {/* Glow para partículas */}
                    <filter id="particle-glow">
                        <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                        <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                {/* LÍNEAS ROSA - Múltiples capas para efecto fluido */}
                <g filter="url(#ultra-glow-rose)">
                    <AnimatedFluidLine
                        pathData={roseMainPath}
                        stroke="url(#fluid-rose-1)"
                        strokeWidth={3}
                        opacity={0.9}
                        scrollYProgress={scrollYProgress}
                    />
                    <AnimatedFluidLine
                        pathData={roseSecondary1}
                        stroke="url(#fluid-rose-2)"
                        strokeWidth={2}
                        opacity={0.6}
                        scrollYProgress={scrollYProgress}
                    />
                    <AnimatedFluidLine
                        pathData={roseSecondary2}
                        stroke="url(#fluid-rose-2)"
                        strokeWidth={2}
                        opacity={0.6}
                        scrollYProgress={scrollYProgress}
                    />
                </g>

                {/* LÍNEAS AZUL - Múltiples capas para efecto fluido */}
                <g filter="url(#ultra-glow-blue)">
                    <AnimatedFluidLine
                        pathData={blueMainPath}
                        stroke="url(#fluid-blue-1)"
                        strokeWidth={3}
                        opacity={0.9}
                        scrollYProgress={scrollYProgress}
                    />
                    <AnimatedFluidLine
                        pathData={blueSecondary1}
                        stroke="url(#fluid-blue-2)"
                        strokeWidth={2}
                        opacity={0.6}
                        scrollYProgress={scrollYProgress}
                    />
                    <AnimatedFluidLine
                        pathData={blueSecondary2}
                        stroke="url(#fluid-blue-2)"
                        strokeWidth={2}
                        opacity={0.6}
                        scrollYProgress={scrollYProgress}
                    />
                </g>

                {/* PARTÍCULAS BRILLANTES - Rosa (más cantidad) */}
                {[...Array(15)].map((_, i) => (
                    <motion.circle
                        key={`rose - particle - ${i} `}
                        r="2"
                        fill={i % 3 === 0 ? "rgba(251, 207, 232, 0.9)" : i % 3 === 1 ? "rgba(251, 113, 133, 0.8)" : "rgba(244, 63, 94, 0.7)"}
                        filter="url(#particle-glow)"
                        initial={{ opacity: 0 }}
                        animate={{
                            opacity: [0, 1, 0.8, 1, 0],
                            r: [1.5, 2.5, 2, 3, 1.5],
                            scale: [1, 1.3, 1, 1.5, 1]
                        }}
                        transition={{
                            duration: 3 + (i * 0.2),
                            delay: i * 0.2,
                            repeat: Infinity,
                            repeatDelay: 0.5
                        }}
                    >
                        <animateMotion
                            dur={`${10 + i} s`}
                            repeatCount="indefinite"
                            begin={`${i * 0.3} s`}
                            path={i % 3 === 0 ? roseMainPath : i % 3 === 1 ? roseSecondary1 : roseSecondary2}
                        />
                    </motion.circle>
                ))}

                {/* PARTÍCULAS BRILLANTES - Azul (más cantidad) */}
                {[...Array(15)].map((_, i) => (
                    <motion.circle
                        key={`blue - particle - ${i} `}
                        r="2"
                        fill={i % 3 === 0 ? "rgba(224, 242, 254, 0.9)" : i % 3 === 1 ? "rgba(147, 197, 253, 0.8)" : "rgba(96, 165, 250, 0.7)"}
                        filter="url(#particle-glow)"
                        initial={{ opacity: 0 }}
                        animate={{
                            opacity: [0, 1, 0.8, 1, 0],
                            r: [1.5, 2.5, 2, 3, 1.5],
                            scale: [1, 1.3, 1, 1.5, 1]
                        }}
                        transition={{
                            duration: 3 + (i * 0.2),
                            delay: i * 0.2,
                            repeat: Infinity,
                            repeatDelay: 0.5
                        }}
                    >
                        <animateMotion
                            dur={`${10 + i} s`}
                            repeatCount="indefinite"
                            begin={`${i * 0.3} s`}
                            path={i % 3 === 0 ? blueMainPath : i % 3 === 1 ? blueSecondary1 : blueSecondary2}
                        />
                    </motion.circle>
                ))}

                {/* Punto de encuentro brillante en el centro */}
                <motion.circle
                    cx="600"
                    cy="3180"
                    r="8"
                    fill="rgba(255, 255, 255, 0.9)"
                    filter="url(#ultra-glow-rose)"
                    animate={{
                        opacity: [0.6, 1, 0.6],
                        r: [6, 10, 6],
                        scale: [0.9, 1.2, 0.9]
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
            </svg>
        </motion.div>
    )
}

'use client'

import { motion } from 'framer-motion'
import { memo } from 'react'

function EtherealBackground() {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 bg-ivory">
            {/* Capa base: Brillo dorado sutil moviéndose lentamente */}
            <motion.div
                className="absolute -top-[20%] -left-[10%] w-[70%] h-[70%] rounded-full opacity-60 mix-blend-multiply filter blur-[80px] sm:blur-[120px]"
                style={{
                    background: 'radial-gradient(circle, #E7D7A5 0%, rgba(248, 248, 246, 0) 70%)',
                }}
                animate={{
                    x: [0, 50, 0],
                    y: [0, 30, 0],
                    scale: [1, 1.1, 1],
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            />

            {/* Capa 2: Orbe dorado principal (Luz cálida) */}
            <motion.div
                className="absolute top-[20%] right-[10%] w-[50%] h-[60%] rounded-full opacity-50 mix-blend-multiply filter blur-[60px] sm:blur-[100px]"
                style={{
                    background: 'radial-gradient(circle, #C6A75E 0%, rgba(248, 248, 246, 0) 70%)',
                }}
                animate={{
                    x: [0, -30, 0],
                    y: [0, 50, 0],
                    rotate: [0, 10, 0],
                }}
                transition={{
                    duration: 25,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2
                }}
            />

            {/* Capa 3: Luz blanca/perla (Brillo celestial) */}
            <motion.div
                className="absolute bottom-[10%] left-[20%] w-[60%] h-[50%] rounded-full opacity-60 mix-blend-overlay filter blur-[70px] sm:blur-[110px]"
                style={{
                    background: 'radial-gradient(circle, #FFFFFF 0%, rgba(255, 255, 255, 0) 60%)',
                }}
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 5
                }}
            />

            {/* Textura de grano sutil (Ruido) para acabado premium */}
            <div
                className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                }}
            />
        </div>
    )
}

export default memo(EtherealBackground)

'use client'

import { motion } from 'framer-motion'
import { useEffect, useState, memo } from 'react'

interface Petal {
    id: number
    x: number
    y: number
    rotation: number
    scale: number
    color: string
}

const PetalExplosion = ({ isActive }: { isActive: boolean }) => {
    const [petals, setPetals] = useState<Petal[]>([])

    useEffect(() => {
        if (isActive) {
            // Create explosion of petals
            const newPetals = Array.from({ length: 40 }).map((_, i) => ({
                id: i,
                x: 0, // All start from center relative to container
                y: 0,
                rotation: Math.random() * 360,
                scale: 0.5 + Math.random() * 0.8,
                color: ['#FFFFFF', '#F8F8F6', '#E7D7A5', '#D4AF37'][Math.floor(Math.random() * 4)],
            }))
            setPetals(newPetals)
        }
    }, [isActive])

    if (!isActive) return null

    return (
        <div className="absolute inset-0 z-[60] overflow-hidden pointer-events-none flex items-center justify-center">
            {petals.map((petal) => (
                <motion.div
                    key={petal.id}
                    initial={{
                        opacity: 1,
                        scale: 0,
                        x: 0,
                        y: 0
                    }}
                    animate={{
                        opacity: [1, 1, 0],
                        scale: [0, petal.scale, petal.scale * 0.8],
                        x: (Math.random() - 0.5) * window.innerWidth * 1.5, // Explode outwards wide
                        y: window.innerHeight * 0.8 + Math.random() * 200, // Fall down
                        rotate: petal.rotation + Math.random() * 720, // Spin
                    }}
                    transition={{
                        duration: 2 + Math.random() * 1.5,
                        ease: "easeOut",
                        times: [0, 0.2, 1]
                    }}
                    className="absolute w-4 h-4 rounded-full"
                    style={{
                        backgroundColor: petal.color,
                        borderRadius: '50% 0 50% 0', // Petal shape
                    }}
                />
            ))}
        </div>
    )
}

export default memo(PetalExplosion)

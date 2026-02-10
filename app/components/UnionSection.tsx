"use client"

import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useScroll, useTransform, useSpring } from 'framer-motion'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { invitacionConfig } from '../config/invitacion'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'
import FluidConnectingLines from './FluidConnectingLines'

// Register GSAP plugins
if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger)
}

// Typewriter Effect Component
function TypewriterText({ text, delay = 0 }: { text: string; delay?: number }) {
    const [displayText, setDisplayText] = useState('')
    const [currentIndex, setCurrentIndex] = useState(0)
    const [isVisible, setIsVisible] = useState(false)
    const ref = useRef<HTMLDivElement>(null)
    const inView = useInView(ref, { once: true, amount: 0.5 })

    useEffect(() => {
        if (inView) {
            const timer = setTimeout(() => setIsVisible(true), delay)
            return () => clearTimeout(timer)
        }
    }, [inView, delay])

    useEffect(() => {
        if (!isVisible || currentIndex >= text.length) return

        const timer = setTimeout(() => {
            setDisplayText(prev => prev + text[currentIndex])
            setCurrentIndex(prev => prev + 1)
        }, 50)

        return () => clearTimeout(timer)
    }, [currentIndex, text, isVisible])

    return (
        <div ref={ref} className="font-cormorant italic text-lg sm:text-xl md:text-2xl text-gray-700 leading-relaxed">
            {displayText}
            {isVisible && currentIndex < text.length && (
                <motion.span
                    className="inline-block w-0.5 h-6 bg-gray-700 ml-1"
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                />
            )}
        </div>
    )
}

// Film Strip Timeline - Cinematic Experience
function FilmStripTimeline({ isInView, config }: { isInView: boolean; config: typeof invitacionConfig }) {
    const containerRef = useRef<HTMLDivElement>(null)
    const moments = config.timelineMoments || { ella: [], el: [], union: [] }
    const [lightboxOpen, setLightboxOpen] = useState(false)
    const [lightboxIndex, setLightboxIndex] = useState(0)

    // Prepare all images for lightbox
    const allImages = [
        ...moments.ella.map(m => ({ src: m.image, title: `${m.year} - ${m.caption}` })),
        ...moments.el.map(m => ({ src: m.image, title: `${m.year} - ${m.caption}` })),
        ...moments.union.map(m => ({ src: m.image, title: `${m.year} - ${m.caption}` }))
    ]

    const openLightbox = (imageUrl: string) => {
        const index = allImages.findIndex(img => img.src === imageUrl)
        if (index !== -1) {
            setLightboxIndex(index)
            setLightboxOpen(true)
        }
    }

    // GSAP ScrollTrigger animations
    useEffect(() => {
        if (!isInView || !containerRef.current) return

        const ctx = gsap.context(() => {
            // Animate left line (Ella)
            gsap.fromTo(
                '.line-ella',
                { scaleY: 0 },
                {
                    scaleY: 1,
                    duration: 2,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: '.section-historias',
                        start: 'top center',
                        end: 'bottom center',
                        scrub: 1,
                    },
                }
            )

            // Animate right line (Él)
            gsap.fromTo(
                '.line-el',
                { scaleY: 0 },
                {
                    scaleY: 1,
                    duration: 2,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: '.section-historias',
                        start: 'top center',
                        end: 'bottom center',
                        scrub: 1,
                    },
                }
            )

            // Animate film frames - Ella
            gsap.utils.toArray<HTMLElement>('.film-frame-ella').forEach((frame, i) => {
                gsap.fromTo(
                    frame,
                    {
                        opacity: 0,
                        x: -80,
                        rotateY: -45,
                    },
                    {
                        opacity: 1,
                        x: 0,
                        rotateY: 0,
                        duration: 1,
                        ease: 'back.out(1.5)',
                        scrollTrigger: {
                            trigger: frame,
                            start: 'top 85%',
                            toggleActions: 'play none none reverse',
                        },
                    }
                )
            })

            // Animate film frames - Él
            gsap.utils.toArray<HTMLElement>('.film-frame-el').forEach((frame, i) => {
                gsap.fromTo(
                    frame,
                    {
                        opacity: 0,
                        x: 80,
                        rotateY: 45,
                    },
                    {
                        opacity: 1,
                        x: 0,
                        rotateY: 0,
                        duration: 1,
                        ease: 'back.out(1.5)',
                        scrollTrigger: {
                            trigger: frame,
                            start: 'top 85%',
                            toggleActions: 'play none none reverse',
                        },
                    }
                )
            })

            // SVG path animations handled by Framer Motion with scroll progress

            // Animate union frames
            gsap.utils.toArray<HTMLElement>('.film-frame-union').forEach((frame, i) => {
                gsap.fromTo(
                    frame,
                    {
                        opacity: 0,
                        scale: 0.5,
                        rotateZ: -15,
                    },
                    {
                        opacity: 1,
                        scale: 1,
                        rotateZ: 0,
                        duration: 1.2,
                        ease: 'elastic.out(1, 0.6)',
                        scrollTrigger: {
                            trigger: frame,
                            start: 'top 80%',
                            toggleActions: 'play none none reverse',
                        },
                    }
                )
            })
        }, containerRef)

        return () => ctx.revert()
    }, [isInView])

    return (
        <div ref={containerRef} className="relative">
            {/* Background film grain effect */}
            <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGQ9Ik0wIDBoMzAwdjMwMEgweiIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMDUiLz48L3N2Zz4=')]" />

            {/* Fluid Connecting Lines - Separate optimized component */}
            <FluidConnectingLines />

            {/* SECTION 1: DOS HISTORIAS */}
            <div className="section-historias relative min-h-screen py-32">
                {/* Title */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 1.2 }}
                    className="text-center mb-24"
                >
                    <div className="flex items-center justify-center gap-8">
                        <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-cinzel text-charcoal font-light tracking-widest">
                            Dos
                        </h2>
                        {/* Decorative separator */}
                        <div className="flex flex-col items-center gap-2">
                            <div className="w-px h-12 bg-gradient-to-b from-transparent via-gold to-transparent" />
                            <div className="w-3 h-3 rotate-45 border-2 border-gold" />
                            <div className="w-px h-12 bg-gradient-to-b from-gold via-gold to-transparent" />
                        </div>
                        <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-cinzel text-charcoal font-light tracking-widest">
                            Historias
                        </h2>
                    </div>
                </motion.div>

                {/* Two parallel film strips */}
                <div className="max-w-7xl mx-auto px-4 relative">
                    {/* Left line - Ella (Rose Gold) */}
                    <div className="absolute left-1/3 top-0 bottom-0 w-1 -translate-x-1/2">
                        <div className="line-ella absolute inset-0 bg-gradient-to-b from-transparent via-rose-400/60 to-transparent origin-top" />
                        {/* Film strip perforations */}
                        {[...Array(20)].map((_, i) => (
                            <div
                                key={`perf-ella-${i}`}
                                className="absolute left-1/2 -translate-x-1/2 w-2 h-2 bg-rose-400/30 rounded-full"
                                style={{ top: `${i * 5}%` }}
                            />
                        ))}
                    </div>

                    {/* Right line - Él (Blue) */}
                    <div className="absolute right-1/3 top-0 bottom-0 w-1 translate-x-1/2">
                        <div className="line-el absolute inset-0 bg-gradient-to-b from-transparent via-blue-400/60 to-transparent origin-top" />
                        {/* Film strip perforations */}
                        {[...Array(20)].map((_, i) => (
                            <div
                                key={`perf-el-${i}`}
                                className="absolute left-1/2 -translate-x-1/2 w-2 h-2 bg-blue-400/30 rounded-full"
                                style={{ top: `${i * 5}%` }}
                            />
                        ))}
                    </div>

                    {/* Ella's film frames (left) - clustered like grapes */}
                    <div className="space-y-20 pb-32">
                        {moments.ella.slice(0, 2).map((moment, i) => (
                            <div
                                key={`ella-historia-${i}`}
                                className="relative flex items-center gap-8"
                                style={{
                                    marginLeft: i === 0 ? '10%' : '18%',
                                    marginTop: i === 0 ? '0' : '-120px'
                                }}
                            >
                                <div
                                    className="film-frame-ella w-64 sm:w-72 md:w-80 cursor-pointer hover:scale-105 transition-transform duration-300"
                                    style={{ transform: `rotate(${i === 0 ? -3 : 2}deg)` }}
                                    onClick={() => openLightbox(moment.image)}
                                >
                                    {/* Soft film frame */}
                                    <div className="relative bg-white/95 p-3 shadow-xl rounded-sm border-2 border-rose-200/30 hover:border-rose-300/50 transition-colors">
                                        {/* Decorative corners */}
                                        <div className="absolute top-1 left-1 w-3 h-3 border-l-2 border-t-2 border-rose-300/40" />
                                        <div className="absolute top-1 right-1 w-3 h-3 border-r-2 border-t-2 border-rose-300/40" />
                                        <div className="absolute bottom-1 left-1 w-3 h-3 border-l-2 border-b-2 border-rose-300/40" />
                                        <div className="absolute bottom-1 right-1 w-3 h-3 border-r-2 border-b-2 border-rose-300/40" />

                                        {/* Photo */}
                                        <div className="relative w-full h-64 sm:h-72 md:h-80 overflow-hidden rounded-sm">
                                            <Image
                                                src={moment.image}
                                                alt={moment.caption}
                                                fill
                                                className="object-cover"
                                                unoptimized
                                            />
                                        </div>

                                        {/* Info strip */}
                                        <div className="bg-gradient-to-r from-rose-50 to-white text-rose-600 text-center py-3 mt-3 rounded-sm">
                                            <p className="font-cormorant italic text-xl">{moment.year}</p>
                                            <p className="font-cinzel text-xs tracking-widest uppercase opacity-70">{moment.caption}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Typewriter quote */}
                                {moment.quote && (
                                    <div className="hidden lg:block max-w-xs">
                                        <TypewriterText text={moment.quote} delay={i * 1000 + 500} />
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Él's film frames (right) - clustered like grapes */}
                    <div className="absolute top-32 right-0 space-y-20 pb-32" style={{ marginRight: '10%' }}>
                        {moments.el.slice(0, 2).map((moment, i) => (
                            <div
                                key={`el-historia-${i}`}
                                className="relative flex items-center gap-8 flex-row-reverse"
                                style={{
                                    marginRight: i === 0 ? '0' : '-60px',
                                    marginTop: i === 0 ? '0' : '-100px'
                                }}
                            >
                                <div
                                    className="film-frame-el w-64 sm:w-72 md:w-80 cursor-pointer hover:scale-105 transition-transform duration-300"
                                    style={{ transform: `rotate(${i === 0 ? 4 : -2}deg)` }}
                                    onClick={() => openLightbox(moment.image)}
                                >
                                    {/* Soft film frame */}
                                    <div className="relative bg-white/95 p-3 shadow-xl rounded-sm border-2 border-blue-200/30 hover:border-blue-300/50 transition-colors">
                                        {/* Decorative corners */}
                                        <div className="absolute top-1 left-1 w-3 h-3 border-l-2 border-t-2 border-blue-300/40" />
                                        <div className="absolute top-1 right-1 w-3 h-3 border-r-2 border-t-2 border-blue-300/40" />
                                        <div className="absolute bottom-1 left-1 w-3 h-3 border-l-2 border-b-2 border-blue-300/40" />
                                        <div className="absolute bottom-1 right-1 w-3 h-3 border-r-2 border-b-2 border-blue-300/40" />

                                        {/* Photo */}
                                        <div className="relative w-full h-64 sm:h-72 md:h-80 overflow-hidden rounded-sm">
                                            <Image
                                                src={moment.image}
                                                alt={moment.caption}
                                                fill
                                                className="object-cover"
                                                unoptimized
                                            />
                                        </div>

                                        {/* Info strip */}
                                        <div className="bg-gradient-to-r from-blue-50 to-white text-blue-600 text-center py-3 mt-3 rounded-sm">
                                            <p className="font-cormorant italic text-xl">{moment.year}</p>
                                            <p className="font-cinzel text-xs tracking-widest uppercase opacity-70">{moment.caption}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Typewriter quote */}
                                {moment.quote && (
                                    <div className="hidden lg:block max-w-xs text-right">
                                        <TypewriterText text={moment.quote} delay={i * 1000 + 700} />
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* SECTION 2: DOS CAMINOS */}
            <div className="section-caminos relative min-h-screen py-32">
                {/* Title */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2 }}
                    className="text-center mb-24"
                >
                    <div className="flex items-center justify-center gap-8">
                        <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-cinzel text-charcoal font-light tracking-widest">
                            Dos
                        </h2>
                        {/* Decorative separator */}
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
                            <div className="w-4 h-4 rotate-45 border-2 border-gold bg-white" />
                            <div className="w-12 h-px bg-gradient-to-l from-transparent via-gold to-transparent" />
                        </div>
                        <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-cinzel text-charcoal font-light tracking-widest">
                            Caminos
                        </h2>
                    </div>
                </motion.div>

                {/* Continue film strips with remaining moments */}
                <div className="max-w-7xl mx-auto px-4 relative">
                    {/* Lines continue */}
                    <div className="absolute left-1/3 top-0 bottom-0 w-1 -translate-x-1/2 bg-gradient-to-b from-rose-400/60 via-rose-400/60 to-transparent" />
                    <div className="absolute right-1/3 top-0 bottom-0 w-1 translate-x-1/2 bg-gradient-to-b from-blue-400/60 via-blue-400/60 to-transparent" />

                    {/* Ella's remaining moments - clustered */}
                    <div className="space-y-16 pb-32">
                        {moments.ella.slice(2).map((moment, i) => (
                            <div
                                key={`ella-camino-${i}`}
                                className="relative"
                                style={{
                                    marginLeft: i % 2 === 0 ? '12%' : '20%',
                                    marginTop: i === 0 ? '0' : '-100px'
                                }}
                            >
                                <div
                                    className="film-frame-ella w-64 sm:w-72 md:w-80"
                                    style={{ transform: `rotate(${i % 2 === 0 ? -2 : 3}deg)` }}
                                >
                                    <div className="relative bg-white/95 p-3 shadow-xl rounded-sm border-2 border-rose-200/30">
                                        <div className="absolute top-1 left-1 w-3 h-3 border-l-2 border-t-2 border-rose-300/40" />
                                        <div className="absolute top-1 right-1 w-3 h-3 border-r-2 border-t-2 border-rose-300/40" />
                                        <div className="absolute bottom-1 left-1 w-3 h-3 border-l-2 border-b-2 border-rose-300/40" />
                                        <div className="absolute bottom-1 right-1 w-3 h-3 border-r-2 border-b-2 border-rose-300/40" />
                                        <div className="relative w-full h-64 sm:h-72 md:h-80 overflow-hidden rounded-sm">
                                            <Image
                                                src={moment.image}
                                                alt={moment.caption}
                                                fill
                                                className="object-cover"
                                                unoptimized
                                            />
                                        </div>
                                        <div className="bg-gradient-to-r from-rose-50 to-white text-rose-600 text-center py-3 mt-3 rounded-sm">
                                            <p className="font-cormorant italic text-xl">{moment.year}</p>
                                            <p className="font-cinzel text-xs tracking-widest uppercase opacity-70">{moment.caption}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Él's remaining moments - clustered */}
                    <div className="absolute top-32 right-0 space-y-16 pb-32" style={{ marginRight: '12%' }}>
                        {moments.el.slice(2).map((moment, i) => (
                            <div
                                key={`el-camino-${i}`}
                                className="relative"
                                style={{
                                    marginRight: i % 2 === 0 ? '0' : '-50px',
                                    marginTop: i === 0 ? '0' : '-90px'
                                }}
                            >
                                <div
                                    className="film-frame-el w-64 sm:w-72 md:w-80"
                                    style={{ transform: `rotate(${i % 2 === 0 ? 3 : -4}deg)` }}
                                >
                                    <div className="relative bg-white/95 p-3 shadow-xl rounded-sm border-2 border-blue-200/30">
                                        <div className="absolute top-1 left-1 w-3 h-3 border-l-2 border-t-2 border-blue-300/40" />
                                        <div className="absolute top-1 right-1 w-3 h-3 border-r-2 border-t-2 border-blue-300/40" />
                                        <div className="absolute bottom-1 left-1 w-3 h-3 border-l-2 border-b-2 border-blue-300/40" />
                                        <div className="absolute bottom-1 right-1 w-3 h-3 border-r-2 border-b-2 border-blue-300/40" />
                                        <div className="relative w-full h-64 sm:h-72 md:h-80 overflow-hidden rounded-sm">
                                            <Image
                                                src={moment.image}
                                                alt={moment.caption}
                                                fill
                                                className="object-cover"
                                                unoptimized
                                            />
                                        </div>
                                        <div className="bg-gradient-to-r from-blue-50 to-white text-blue-600 text-center py-3 mt-3 rounded-sm">
                                            <p className="font-cormorant italic text-xl">{moment.year}</p>
                                            <p className="font-cinzel text-xs tracking-widest uppercase opacity-70">{moment.caption}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* SECTION 3: UN MISMO SÍ - INTERTWINING */}
            <div className="section-union relative min-h-screen py-32">
                {/* Title */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: [0.34, 1.56, 0.64, 1] }}
                    className="text-center mb-32"
                >
                    <motion.h1
                        className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-cinzel text-gold font-bold tracking-wider"
                        animate={{
                            textShadow: [
                                '0 0 20px rgba(198, 167, 94, 0.3)',
                                '0 0 60px rgba(198, 167, 94, 0.8)',
                                '0 0 30px rgba(198, 167, 94, 0.5)',
                            ],
                        }}
                        transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                    >
                        Un mismo <span className="italic font-cormorant">"sí"</span>
                    </motion.h1>
                </motion.div>

                {/* Intertwining wavy lines with magical glow */}
                <div className="max-w-7xl mx-auto px-4 relative">
                    <svg className="absolute left-0 right-0 top-0 h-[800px] w-full" viewBox="0 0 800 800" preserveAspectRatio="xMidYMid meet">
                        <defs>
                            {/* Magical glow filters */}
                            <filter id="glow-rose">
                                <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                                <feMerge>
                                    <feMergeNode in="coloredBlur" />
                                    <feMergeNode in="SourceGraphic" />
                                </feMerge>
                            </filter>
                            <filter id="glow-blue">
                                <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                                <feMerge>
                                    <feMergeNode in="coloredBlur" />
                                    <feMergeNode in="SourceGraphic" />
                                </feMerge>
                            </filter>
                            <filter id="glow-gold">
                                <feGaussianBlur stdDeviation="6" result="coloredBlur" />
                                <feMerge>
                                    <feMergeNode in="coloredBlur" />
                                    <feMergeNode in="SourceGraphic" />
                                </feMerge>
                            </filter>
                        </defs>

                        {/* Left wavy line (rose) - intertwining */}
                        <motion.path
                            d="M 250,0 Q 240,100 250,200 Q 260,300 350,400 Q 440,500 450,600 Q 460,700 550,800"
                            stroke="rgba(251, 113, 133, 0.8)"
                            strokeWidth="5"
                            fill="none"
                            strokeLinecap="round"
                            filter="url(#glow-rose)"
                            initial={{ pathLength: 0, opacity: 0 }}
                            whileInView={{ pathLength: 1, opacity: 1 }}
                            viewport={{ once: false, amount: 0.3 }}
                            transition={{
                                pathLength: { duration: 3, ease: "easeInOut" },
                                opacity: { duration: 0.5 }
                            }}
                        />

                        {/* Right wavy line (blue) - intertwining */}
                        <motion.path
                            d="M 550,0 Q 560,100 550,200 Q 540,300 450,400 Q 360,500 350,600 Q 340,700 250,800"
                            stroke="rgba(96, 165, 250, 0.8)"
                            strokeWidth="5"
                            fill="none"
                            strokeLinecap="round"
                            filter="url(#glow-blue)"
                            initial={{ pathLength: 0, opacity: 0 }}
                            whileInView={{ pathLength: 1, opacity: 1 }}
                            viewport={{ once: false, amount: 0.3 }}
                            transition={{
                                pathLength: { duration: 3, ease: "easeInOut", delay: 0.3 },
                                opacity: { duration: 0.5, delay: 0.3 }
                            }}
                        />

                        {/* Center fusion wavy line (gold) */}
                        <motion.path
                            d="M 400,400 Q 390,500 400,600 Q 410,700 400,800"
                            stroke="rgba(198, 167, 94, 1)"
                            strokeWidth="7"
                            fill="none"
                            strokeLinecap="round"
                            filter="url(#glow-gold)"
                            initial={{ pathLength: 0, opacity: 0 }}
                            whileInView={{ pathLength: 1, opacity: 1 }}
                            viewport={{ once: false, amount: 0.3 }}
                            transition={{
                                pathLength: { duration: 2.5, ease: "easeInOut", delay: 1.2 },
                                opacity: { duration: 0.5, delay: 1.2 }
                            }}
                        />

                        {/* Sparkles along the paths */}
                        {[...Array(12)].map((_, i) => (
                            <motion.circle
                                key={i}
                                cx={400 + Math.sin(i * 0.5) * 150}
                                cy={400 + i * 30}
                                r="3"
                                fill={i % 3 === 0 ? "rgba(251, 113, 133, 0.8)" : i % 3 === 1 ? "rgba(96, 165, 250, 0.8)" : "rgba(198, 167, 94, 1)"}
                                initial={{ scale: 0, opacity: 0 }}
                                whileInView={{ scale: [0, 1.5, 0], opacity: [0, 1, 0] }}
                                viewport={{ once: false }}
                                transition={{
                                    duration: 2,
                                    delay: 1.5 + i * 0.15,
                                    repeat: Infinity,
                                    repeatDelay: 3
                                }}
                            />
                        ))}
                    </svg>

                    {/* Union film frames (center) - clustered like grapes */}
                    <div className="relative z-10 flex flex-col items-center space-y-12 pt-32">
                        {moments.union.map((moment, i) => (
                            <div
                                key={`union-${i}`}
                                className="film-frame-union cursor-pointer hover:scale-105 transition-transform duration-300"
                                style={{
                                    marginTop: i === 0 ? '0' : '-80px',
                                    marginLeft: i % 2 === 0 ? '0' : '40px'
                                }}
                                onClick={() => openLightbox(moment.image)}
                            >
                                <div
                                    className="relative bg-white/98 p-4 shadow-2xl w-72 sm:w-80 md:w-96 rounded-lg border-3 border-gold/20 hover:border-gold/40 transition-colors"
                                    style={{ transform: `rotate(${i === 0 ? -2 : i === 1 ? 3 : -1}deg)` }}
                                >
                                    {/* Golden decorative corners */}
                                    <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-gold/50" />
                                    <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-gold/50" />
                                    <div className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 border-gold/50" />
                                    <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-gold/50" />

                                    {/* Photo */}
                                    <div className="relative w-full h-72 sm:h-80 md:h-96 overflow-hidden rounded-md">
                                        <Image
                                            src={moment.image}
                                            alt={moment.caption}
                                            fill
                                            className="object-cover"
                                            unoptimized
                                        />
                                        {/* Subtle golden overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-gold/10 to-transparent" />

                                        {/* Golden glow on hover */}
                                        <motion.div
                                            className="absolute inset-0 border-4 border-gold/0 rounded-md"
                                            whileHover={{
                                                borderColor: 'rgba(198, 167, 94, 0.4)',
                                                boxShadow: '0 0 30px rgba(198, 167, 94, 0.3)',
                                            }}
                                        />
                                    </div>

                                    {/* Info strip */}
                                    <div className="bg-gradient-to-r from-gold/10 via-white to-gold/10 text-gold text-center py-4 mt-4 rounded-md">
                                        <p className="font-cormorant italic text-2xl font-bold">{moment.year}</p>
                                        <p className="font-cinzel text-sm tracking-widest uppercase opacity-80">{moment.caption}</p>
                                        {moment.quote && (
                                            <p className="font-cormorant italic text-base mt-2 opacity-70">"{moment.quote}"</p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Final message */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="text-center mt-32"
                    >
                        <h3 className="text-4xl sm:text-5xl md:text-6xl font-cinzel text-gold font-bold tracking-wider mb-6">
                            Para Siempre
                        </h3>
                        <div className="flex items-center justify-center gap-4">
                            <div className="w-20 h-px bg-gradient-to-r from-transparent to-gold/50" />
                            <div className="text-3xl text-gold">♥</div>
                            <div className="w-20 h-px bg-gradient-to-l from-transparent to-gold/50" />
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Lightbox for all images */}
            <Lightbox
                open={lightboxOpen}
                close={() => setLightboxOpen(false)}
                index={lightboxIndex}
                slides={allImages}
                styles={{
                    container: { backgroundColor: 'rgba(0, 0, 0, 0.95)' },
                }}
            />
        </div>
    )
}

export default function UnionSection() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: false, amount: 0.1 })
    const config = invitacionConfig

    return (
        <section
            ref={ref}
            className="relative bg-gradient-to-b from-white via-cream/10 to-white overflow-hidden"
        >
            <FilmStripTimeline isInView={isInView} config={config} />
        </section>
    )
}

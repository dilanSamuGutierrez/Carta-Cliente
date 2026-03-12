"use client"

import { useRef, useEffect, useState } from "react"
import { Heart, Music, Play, Pause, ChevronLeft, ChevronRight } from "lucide-react"
import { Card } from "@/components/ui/card"

interface LetterContentProps {
  isVisible: boolean
}

function useInView(ref: React.RefObject<HTMLElement | null>, threshold = 0.1) {
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
        }
      },
      { threshold }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [ref, threshold])

  return isInView
}

function AnimatedSection({
  children,
  delay = 0,
  className = ""
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref)

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${className}`}
      style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? "translateY(0)" : "translateY(30px)",
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}

function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const audioRef = useRef<HTMLAudioElement>(null)

  // Play / Pause
  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  // Retroceder 10s
  const rewind = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = Math.max(0, audioRef.current.currentTime - 10)
    }
  }

  // Adelantar 10s
  const forward = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = Math.min(
        audioRef.current.duration,
        audioRef.current.currentTime + 10
      )
    }
  }

  // Actualizar tiempo cada segundo
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const updateTime = () => setCurrentTime(audio.currentTime)
    audio.addEventListener("timeupdate", updateTime)
    audio.addEventListener("loadedmetadata", () => setDuration(audio.duration))

    return () => {
      audio.removeEventListener("timeupdate", updateTime)
    }
  }, [])

  // Formatear segundos a mm:ss
  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`
  }

  // Cambiar posición del audio arrastrando la barra
  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (audioRef.current) {
      audioRef.current.currentTime = Number(e.target.value)
      setCurrentTime(Number(e.target.value))
    }
  }

  return (
    <div className="bg-gradient-to-r from-primary/10 via-primary/20 to-primary/10 rounded-2xl p-6 shadow-lg border border-primary/20">
      <div className="flex items-center gap-4">
        {/* Retroceder */}
        <button
          onClick={rewind}
          className="w-12 h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center shadow hover:scale-110 transition-transform duration-300"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Play/Pause */}
        <button
          onClick={togglePlay}
          className="w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 hover:shadow-xl"
        >
          {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
        </button>

        {/* Adelantar */}
        <button
          onClick={forward}
          className="w-12 h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center shadow hover:scale-110 transition-transform duration-300"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Info y título */}
        <div className="flex-1 ml-4">
          <div className="flex items-center gap-2 text-foreground font-medium">
            <Music className="w-4 h-4 text-primary" />
            <span>Reproduce</span>
          </div>
          <p className="text-sm text-muted-foreground mt-1">Estas palabras son para ti</p>

          {/* Barra de progreso */}
          <div className="flex items-center gap-2 mt-2">
            <span className="text-xs text-muted-foreground">{formatTime(currentTime)}</span>
            <input
              type="range"
              min={0}
              max={duration}
              step={0.1}
              value={currentTime}
              onChange={handleProgressChange}
              className="flex-1 h-1 rounded-lg bg-primary/40 accent-primary hover:accent-primary/80"
            />
            <span className="text-xs text-muted-foreground">{formatTime(duration)}</span>
          </div>
        </div>
      </div>

      {/* Audio oculto */}
      <audio ref={audioRef} src="/audio.mp3" className="hidden" />
    </div>
  )
}


function VideoEmbed() {
  return (
    <div className="relative group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500">
      <div className="aspect-video bg-muted">
        <iframe
          className="w-full h-full group-hover:scale-105 transition-transform duration-500"
          src="https://www.youtube.com/embed/K3Qzzggn--s"
          title="Video especial"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </div>
  )
}

function ImageGallery() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {["/IMAGEN_1.jpeg", "IMAGEN_2.jpeg"].map((src, index) => (
        <div
          key={index}
          className="relative group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
        >
          <div className="aspect-square bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
            <img
              src={src}
              alt={`Imagen ${index + 1}`}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              onError={(e) => {
                const target = e.target as HTMLImageElement
                target.style.display = "none"
                target.parentElement!.innerHTML = `
                  <div class="w-full h-full flex items-center justify-center text-muted-foreground">
                    <span class="text-sm">Imagen ${index + 1}</span>
                  </div>
                `
              }}
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        </div>
      ))}
    </div>
  )
}

function AdditionalTextCard({ text, index }: { text: string; index: number }) {
  return (
    <Card className="p-6 bg-card/80 backdrop-blur-sm border-2 border-primary/20 shadow-lg hover:shadow-xl transition-all duration-300 hover:border-primary/40 hover:-translate-y-1">
      <p className="text-foreground leading-relaxed">{text}</p>
      <div className="mt-4 flex justify-end">
        <Heart
          className="w-4 h-4 text-primary/50 hover:text-primary hover:fill-primary transition-all duration-300 hover:scale-125"
        />
      </div>
    </Card>
  )
}

function Signature() {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className="text-center py-8"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <p className="text-3xl md:text-4xl font-[var(--font-script)] text-foreground" style={{ fontFamily: "var(--font-script)" }}>
        Con todo mi amor,
      </p>
      <p className="text-4xl md:text-5xl font-[var(--font-script)] text-primary mt-2" style={{ fontFamily: "var(--font-script)" }}>
        Juan Esteban
      </p>
      <div className="mt-4 flex justify-center">
        <Heart
          className={`w-8 h-8 text-primary fill-primary transition-all duration-500 ${isHovered ? "scale-125 animate-pulse" : ""
            }`}
        />
      </div>
    </div>
  )
}

export function LetterContent({ isVisible }: LetterContentProps) {
  if (!isVisible) return null

  return (
    <div
      className="w-full max-w-3xl mx-auto px-4 animate-fade-in-up"
      style={{
        animation: "fadeInUp 1s ease-out forwards",
      }}
    >
      {/* Main letter paper */}
      <div className="bg-card rounded-3xl shadow-2xl border border-primary/20 overflow-hidden">
        {/* Paper texture overlay */}
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")",
          }}
        />

        <div className="relative p-6 md:p-10 space-y-10">
          {/* Letter header */}
          <AnimatedSection delay={100}>
            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <Heart className="w-10 h-10 text-primary fill-primary animate-pulse" />
              </div>
              <h1 className="text-2xl md:text-3xl font-medium text-foreground">
                Para alguien muy especial
              </h1>
            </div>
          </AnimatedSection>

          {/* Main letter text */}
          <AnimatedSection delay={300}>
            <div className="bg-secondary/50 rounded-2xl p-6 md:p-8 border border-primary/10">
              <p className="text-lg md:text-xl leading-relaxed text-foreground">
                Hola Alo,
              </p>
              <p className="text-foreground leading-relaxed mt-4">
                en esta carta me gustaria expresar muchas cosas
                entre las cuales están del como te admiro por la mujer valiente
                que salió adelante sin importar lo que pasaste, y la niña tan bella
                con ese gran corazon que conocí, alo mira me gustaria decirte lo especial
                que eres para mi y cuanto significas para mi, aunque no fuiste mi primera
                novia ni la ultima, quiero decirte que lo que sentí contigo fue casi real
                fuera de lo virtual, sin importar nada, esos besos y abrazos los sentía reales
                y nada me hacia feliz mas que verte sonreir y observar lo que construi contigo
                aquellos cosas tan bonitas que vivimos, y que sin importar el problema salíamos
                adelante, aprecio mucho tu cariño que me tuviste y como me aceptaste sin importar
                las cosas o defectos que tuviera, me disculpo contigo si en algún momento, te falte
                al respeto o quizás me excedi con mi actitud, pero creeme cuando te digo que te
                amo sobre todas las cosas, mi conexión contigo es muy profunda, y quizás yo la halla
                cagado, pero tu mas que nadie sabe cuanto es mi amor por ti, y las cosas que haría
                por ti, dejando a un lado lo material y lo físico, por otra parte aclaro que no
                te amo por tu físico o por como me tratas, te amo por como eres, por como es esa
                niña que conocí y las cosas que comparti contigo, esa conexión tan profunda que
                sentimos el uno al otro y las diferentes formas de decirte cuanto me gustabas
                ahora mismo tu me gustas un ∞% y si jeje, mi amor por ti no tiene fin hedionda
                espero y con estas palabras pueda almenos sacarte una sonrisa pucca :3
              </p>
            </div>
          </AnimatedSection>

          {/* Video section */}
          <AnimatedSection delay={500}>
            <div className="space-y-4">
              <h2 className="text-xl font-medium text-foreground text-center flex items-center justify-center gap-2">
                <Heart className="w-5 h-5 text-primary fill-primary" />
                Nuestra canción, Una melodía especial para ti
              </h2>
              <VideoEmbed />
            </div>
          </AnimatedSection>

          {/* Audio section */}
          <AnimatedSection delay={700}>
            <div className="space-y-4">
              <h2 className="text-xl font-medium text-foreground text-center flex items-center justify-center gap-2">
                <Music className="w-5 h-5 text-primary" />
                Escucha esto
              </h2>
              <AudioPlayer />
            </div>
          </AnimatedSection>

          {/* Images section */}
          <AnimatedSection delay={900}>
            <div className="space-y-4">
              <h2 className="text-xl font-medium text-foreground text-center flex items-center justify-center gap-2">
                <Heart className="w-5 h-5 text-primary fill-primary" />
                Nuestros momentos
              </h2>
              <ImageGallery />
            </div>
          </AnimatedSection>

          {/* Additional text cards */}
          <AnimatedSection delay={1100}>
            <div className="space-y-4">
              <h2 className="text-xl font-medium text-foreground text-center">
                Más palabras del corazón
              </h2>
              <div className="grid gap-4">
                <AdditionalTextCard
                  text="No te pido que tomes ya una decisión, 
                        me gustaria que empezaramos conociéndonos 
                        de nuevo o quizás formando otra vez esa
                        confianza que tuviste en mi para quererme 
                        asi como lo hiciste, y tal vez tomar un
                        nuevo camino los dos, e insultarnos de nuevo
                        como lo hacíamos mientras jugábamos y asi"
                  index={0}
                />
                <AdditionalTextCard
                  text="En mi, tengo muchos recuerdos sobre nosotros, 
                        pero el que mas me hizo feliz fue cuando nos
                        desvelábamos jugando, y que si tenia que madrugar
                        tu me decias que me quedara contigo para hablar 
                        o jugar, la verdad no me arrepiento de todas esas cosas 
                        bonitas que pasamos pucca :3

                        Esta carta es con todo el amor de Juan para Alondra, y que
                        ella sienta todoooo el amor que siento y tengo por ella "
                  index={1}
                />
              </div>
            </div>
          </AnimatedSection>

          {/* Signature */}
          <AnimatedSection delay={1300}>
            <Signature />
          </AnimatedSection>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          0% {
            opacity: 0;
            transform: translateY(50px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  )
}

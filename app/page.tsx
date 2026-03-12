"use client"

import { useState, useRef, useCallback } from "react"
import { LetterEnvelope } from "@/components/letter-envelope"
import { LetterContent } from "@/components/letter-content"
import { FloatingHearts } from "@/components/floating-hearts"
import { Confetti } from "@/components/confetti"
import { Heart } from "lucide-react"

export default function LoveLetter() {
  const [isOpened, setIsOpened] = useState(false)
  const [isOpening, setIsOpening] = useState(false)
  const [showParticles, setShowParticles] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  const handleOpen = useCallback(() => {
    setIsOpening(true)
    setShowParticles(true)

    // Play optional sound effect (muted by default)
    if (audioRef.current) {
      audioRef.current.volume = 0.3
      audioRef.current.play().catch(() => {
        // Autoplay blocked, that's okay
      })
    }

    // Show content after envelope animation
    setTimeout(() => {
      setIsOpened(true)
    }, 800)

    // Hide particles after animation
    setTimeout(() => {
      setShowParticles(false)
    }, 4000)
  }, [])

  return (
    <main className="min-h-screen bg-background relative overflow-x-hidden">
      {/* Background decorations */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* Gradient orbs */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute top-1/4 right-0 w-80 h-80 bg-accent/20 rounded-full blur-3xl translate-x-1/2" />
        <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-primary/15 rounded-full blur-3xl translate-y-1/2" />
        
        {/* Floating background hearts */}
        {!isOpened && (
          <>
            <Heart className="absolute top-[10%] left-[10%] w-6 h-6 text-primary/20 fill-primary/20 animate-pulse" />
            <Heart className="absolute top-[20%] right-[15%] w-4 h-4 text-primary/15 fill-primary/15 animate-pulse" style={{ animationDelay: "1s" }} />
            <Heart className="absolute top-[60%] left-[5%] w-5 h-5 text-primary/20 fill-primary/20 animate-pulse" style={{ animationDelay: "0.5s" }} />
            <Heart className="absolute top-[40%] right-[8%] w-7 h-7 text-primary/15 fill-primary/15 animate-pulse" style={{ animationDelay: "1.5s" }} />
            <Heart className="absolute bottom-[20%] right-[20%] w-4 h-4 text-primary/20 fill-primary/20 animate-pulse" style={{ animationDelay: "2s" }} />
          </>
        )}
      </div>

      {/* Particles */}
      <FloatingHearts active={showParticles} />
      <Confetti active={showParticles} />

      {/* Sound effect audio (muted by default) */}
      <audio ref={audioRef} preload="auto" muted>
        <source src="/sounds/open.mp3" type="audio/mpeg" />
      </audio>

      {/* Content */}
      <div className="relative z-10">
        {/* Envelope / Cover */}
        {!isOpened && (
          <div className="min-h-screen flex flex-col items-center justify-center px-4 py-10">
            <div className="text-center mb-10 space-y-4">
              <h1 className="text-3xl md:text-4xl font-medium text-foreground text-balance">
                Tienes una carta especial
              </h1>
              <p className="text-muted-foreground text-lg">
                Alguien te escribió con mucho amor
              </p>
            </div>
            <LetterEnvelope onOpen={handleOpen} isOpening={isOpening} />
          </div>
        )}

        {/* Letter Content */}
        {isOpened && (
          <div className="py-10 md:py-16">
            <LetterContent isVisible={isOpened} />
            
            {/* Footer */}
            <footer className="text-center mt-16 pb-10">
              <div className="flex items-center justify-center gap-2 text-muted-foreground">
                <span>Hecho con</span>
                <Heart className="w-4 h-4 text-primary fill-primary animate-pulse" />
                <span>para ti</span>
              </div>
            </footer>
          </div>
        )}
      </div>
    </main>
  )
}

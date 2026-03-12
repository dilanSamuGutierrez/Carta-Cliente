"use client"

import { Heart, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

interface LetterEnvelopeProps {
  onOpen: () => void
  isOpening: boolean
}

export function LetterEnvelope({ onOpen, isOpening }: LetterEnvelopeProps) {
  return (
    <div
      className={`relative transition-all duration-1000 ease-out ${
        isOpening ? "scale-0 opacity-0 rotate-12" : "scale-100 opacity-100"
      }`}
    >
      {/* Envelope */}
      <div className="relative w-80 h-56 md:w-96 md:h-64 perspective-1000">
        {/* Envelope body */}
        <div className="absolute inset-0 bg-card rounded-2xl shadow-2xl border-2 border-primary/30 overflow-hidden">
          {/* Envelope flap */}
          <div
            className={`absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-primary/20 to-primary/10 origin-top transition-transform duration-700 ${
              isOpening ? "rotate-x-180" : ""
            }`}
            style={{
              clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              transformStyle: "preserve-3d",
            }}
          />
          
          {/* Heart seal */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
            <div className="relative">
              <Heart className="w-12 h-12 text-primary fill-primary drop-shadow-lg animate-pulse" />
              <div className="absolute inset-0 animate-ping">
                <Heart className="w-12 h-12 text-primary/30 fill-primary/30" />
              </div>
            </div>
          </div>

          {/* Envelope lines decoration */}
          <div className="absolute bottom-8 left-8 right-8 space-y-2">
            <div className="h-1 bg-primary/20 rounded-full" />
            <div className="h-1 bg-primary/15 rounded-full w-3/4" />
            <div className="h-1 bg-primary/10 rounded-full w-1/2" />
          </div>
        </div>
      </div>

      {/* Open button */}
      <div className="absolute -bottom-20 left-1/2 -translate-x-1/2">
        <Button
          onClick={onOpen}
          size="lg"
          className="group relative overflow-hidden bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg font-medium rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
        >
          <span className="relative z-10 flex items-center gap-2">
            <Mail className="w-5 h-5 group-hover:animate-bounce" />
            Abrir carta
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
        </Button>
      </div>

      {/* Floating mini hearts around envelope */}
      <div className="absolute -top-4 -left-4 animate-bounce" style={{ animationDelay: "0s" }}>
        <Heart className="w-6 h-6 text-primary/60 fill-primary/60" />
      </div>
      <div className="absolute -top-2 -right-6 animate-bounce" style={{ animationDelay: "0.5s" }}>
        <Heart className="w-4 h-4 text-primary/40 fill-primary/40" />
      </div>
      <div className="absolute -bottom-2 -left-8 animate-bounce" style={{ animationDelay: "1s" }}>
        <Heart className="w-5 h-5 text-primary/50 fill-primary/50" />
      </div>
    </div>
  )
}

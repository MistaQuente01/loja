"use client"

import Image from "next/image"
import { useState } from "react"
import { MessageCircle, Instagram, MapPin, Clock, Heart, Sparkles, ChevronDown } from "lucide-react"

const WHATSAPP_NUMBER = "559984693505"
const WHATSAPP_MESSAGE = "Olá! Vi o perfil da Tesouro de Gaveta e gostaria de saber mais sobre as peças disponíveis."

export default function LinktreePage() {
  const [aboutOpen, setAboutOpen] = useState(false)

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Decorative background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-col items-center px-4 py-12 md:py-16 max-w-lg mx-auto">
        {/* Logo */}
        <div className="relative w-48 h-48 md:w-56 md:h-56 mb-6 animate-fade-in">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-02-20%20at%2009.11.39-MmHdP5NNnXMdrlvqQJ7DtDa5l2g2Pd.jpeg"
            alt="Boutique Tesouro de Gaveta - Logo"
            fill
            className="object-contain"
            priority
          />
        </div>

        {/* Brand Name */}
        <div className="text-center mb-8">
          <p className="text-xs tracking-[0.3em] text-primary/80 uppercase mb-1">Boutique</p>
          <h1 className="font-serif text-3xl md:text-4xl font-medium text-primary tracking-wide">
            Tesouro de Gaveta
          </h1>
          <p className="text-muted-foreground text-sm mt-2 italic">
            Desapegamos para você se apegar
          </p>
        </div>

        {/* Main CTA - WhatsApp */}
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full group"
        >
          <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-primary via-primary to-primary/90 p-[1px] transition-all duration-300 hover:shadow-lg hover:shadow-primary/20">
            <div className="flex items-center justify-center gap-3 bg-primary rounded-xl px-6 py-4 transition-all group-hover:bg-primary/95">
              <MessageCircle className="w-5 h-5 text-primary-foreground" />
              <span className="font-medium text-primary-foreground">Falar no WhatsApp</span>
            </div>
          </div>
        </a>

        {/* Secondary Links */}
        <div className="w-full mt-4 space-y-3">
          {/* Instagram */}
          <a
            href="https://instagram.com/tesourodegaveta2"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 w-full border border-border/50 rounded-xl px-6 py-3.5 transition-all hover:border-primary/50 hover:bg-secondary/50 group"
          >
            <Instagram className="w-5 h-5 text-accent group-hover:text-primary transition-colors" />
            <span className="text-foreground group-hover:text-primary transition-colors">
              Siga no Instagram
            </span>
          </a>

          {/* Novidades */}
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Olá! Quero receber novidades da Tesouro de Gaveta!")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 w-full border border-border/50 rounded-xl px-6 py-3.5 transition-all hover:border-primary/50 hover:bg-secondary/50 group"
          >
            <Sparkles className="w-5 h-5 text-accent group-hover:text-primary transition-colors" />
            <span className="text-foreground group-hover:text-primary transition-colors">
              Receber Novidades
            </span>
          </a>
        </div>

        {/* About Section - Collapsible */}
        <div className="w-full mt-8">
          <button
            onClick={() => setAboutOpen(!aboutOpen)}
            className="flex items-center justify-between w-full border border-border/30 rounded-xl px-6 py-4 transition-all hover:border-primary/30 bg-card/50"
          >
            <div className="flex items-center gap-3">
              <Heart className="w-5 h-5 text-accent" />
              <span className="font-medium text-foreground">Sobre Nós</span>
            </div>
            <ChevronDown
              className={`w-5 h-5 text-muted-foreground transition-transform duration-300 ${
                aboutOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          <div
            className={`overflow-hidden transition-all duration-500 ease-in-out ${
              aboutOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <div className="px-6 py-5 border border-t-0 border-border/30 rounded-b-xl bg-card/30 -mt-2">
              <p className="text-muted-foreground leading-relaxed text-sm mb-4">
                A <span className="text-primary font-medium">Tesouro de Gaveta</span> nasceu do amor 
                por peças únicas e da vontade de dar uma nova vida a roupas que merecem ser amadas novamente.
              </p>
              <p className="text-muted-foreground leading-relaxed text-sm mb-4">
                Acreditamos que moda sustentável é sobre escolhas conscientes. Cada peça que passa por 
                aqui é selecionada com carinho, garantindo qualidade e estilo para você se apegar.
              </p>
              <p className="text-muted-foreground leading-relaxed text-sm">
                Desapegar pode ser difícil, mas saber que sua peça vai encontrar um novo amor? 
                Isso não tem preço. ✨
              </p>
            </div>
          </div>
        </div>

        {/* Info Cards */}
        <div className="w-full grid grid-cols-2 gap-3 mt-6">
          <div className="flex flex-col items-center gap-2 border border-border/20 rounded-xl p-4 bg-card/30">
            <Clock className="w-5 h-5 text-primary" />
            <span className="text-xs text-muted-foreground text-center">Atendimento</span>
            <span className="text-sm text-foreground text-center font-medium">Seg-Sáb: 9h-18h</span>
          </div>
          <div className="flex flex-col items-center gap-2 border border-border/20 rounded-xl p-4 bg-card/30">
            <MapPin className="w-5 h-5 text-primary" />
            <span className="text-xs text-muted-foreground text-center">Entrega</span>
            <span className="text-sm text-foreground text-center font-medium">Timon - Teresina</span>
          </div>
        </div>

        {/* Decorative Divider */}
        <div className="flex items-center gap-4 my-8 w-full">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
          <Sparkles className="w-4 h-4 text-primary/50" />
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        </div>

        {/* Footer */}
        <footer className="text-center">
          <p className="text-xs text-muted-foreground">
            Feito com <Heart className="w-3 h-3 inline text-accent" /> por Tesouro de Gaveta
          </p>
          <p className="text-xs text-muted-foreground/50 mt-1">
            © 2026 - Todos os direitos reservados
          </p>
        </footer>
      </div>
    </main>
  )
}





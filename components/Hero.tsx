"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Calendar, MessageCircle, ArrowDown, MapPin, Users, BookOpen } from "lucide-react";
import ModalParticipar from "./ModalParticipar";

export default function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-grid-pattern border-b border-[#262626]">
      {/* Background Radial Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] bg-manifesto/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Coluna Esquerda: Tipografia & Ações */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            
            {/* Pill de Localização Cívica */}
            <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-[#171717] border border-[#2c2c2c] text-xs font-mono text-zinc-300 mb-6">
              <span className="w-2 h-2 rounded-full bg-manifesto animate-pulse" />
              <MapPin className="w-3.5 h-3.5 text-manifesto" />
              <span>MATÃO - SP • COLETIVO POPULAR INDEPENDENTE</span>
            </div>

            {/* Título Principal Brutalist */}
            <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-white leading-[0.95] mb-6">
              POLÍTICA,
              <br />
              HISTÓRIA E
              <br />
              <span className="text-manifesto">CULTURA</span>
              <br />
              EM MATÃO.
            </h1>

            {/* Subtítulo Acessível */}
            <p className="text-base sm:text-lg md:text-xl text-zinc-300 font-normal leading-relaxed max-w-2xl mb-8">
              Um espaço aberto para pensar a nossa cidade, ler clássicos e entender o que acontece na Câmara de Vereadores.
            </p>

            {/* Botões CTA - Ergonomia Mobile (coluna) e Desktop (linha) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 mb-10">
              <a
                href="#eventos"
                className="min-h-[48px] px-7 py-3 rounded-full bg-manifesto hover:bg-manifesto-hover active:scale-95 text-white font-semibold text-center text-sm md:text-base tracking-wide transition-all shadow-lg shadow-manifesto/25 hover:shadow-manifesto/40 flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Próximos Encontros</span>
              </a>

              <button
                onClick={() => setIsModalOpen(true)}
                className="min-h-[48px] px-7 py-3 rounded-full bg-transparent hover:bg-white/10 active:scale-95 text-white border border-white/20 hover:border-white/50 font-semibold text-sm md:text-base tracking-wide transition-all flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>Grupo do WhatsApp</span>
              </button>
            </div>

            {/* Micro-estatísticas cívicas */}
            <div className="grid grid-cols-3 gap-3 pt-6 border-t border-[#262626] max-w-lg">
              <div>
                <div className="font-display text-xl sm:text-2xl font-bold text-white">100%</div>
                <div className="text-[11px] sm:text-xs text-zinc-400">Autônomo & Aberto</div>
              </div>
              <div>
                <div className="font-display text-xl sm:text-2xl font-bold text-manifesto">CASA PIPA</div>
                <div className="text-[11px] sm:text-xs text-zinc-400">& Praças Públicas</div>
              </div>
              <div>
                <div className="font-display text-xl sm:text-2xl font-bold text-white">NOTION CMS</div>
                <div className="text-[11px] sm:text-xs text-zinc-400">Pautas Atualizadas</div>
              </div>
            </div>
          </div>

          {/* Coluna Direita: Fotografia Duotone Editorial com Linhas Brutalistas */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Linhas técnicas de grid / Mira suíça */}
              <div className="absolute -top-3 -left-3 w-6 h-6 border-t-2 border-l-2 border-manifesto z-20 pointer-events-none" />
              <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b-2 border-r-2 border-manifesto z-20 pointer-events-none" />

              {/* Moldura Externa com Efeito Duotone Red & Black */}
              <div className="relative rounded-2xl overflow-hidden border-2 border-[#262626] bg-[#141414] shadow-2xl group">
                
                {/* Imagem Fotográfica com Filtro Vermelho e Textura Halftone */}
                <div className="relative aspect-[4/3] sm:aspect-square w-full overflow-hidden bg-black">
                  <div
                    className="absolute inset-0 bg-cover bg-center filter grayscale contrast-125 brightness-90 transition-transform duration-700 group-hover:scale-105"
                    style={{
                      backgroundImage: "url('/images/mockup-reference.jpg')",
                      backgroundPosition: "center 30%",
                    }}
                  />
                  {/* Gradiente Duotone Vermelho Manifesto Sobreposto */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-manifesto/80 via-black/50 to-manifesto/40 mix-blend-multiply pointer-events-none" />
                  <div className="absolute inset-0 bg-red-950/20 mix-blend-color pointer-events-none" />
                  
                  {/* Efeito Halftone pontilhado sobre a imagem */}
                  <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" />

                  {/* Badges Flutuantes sobre a Imagem */}
                  <div className="absolute top-4 left-4 z-20 flex flex-col gap-1.5">
                    <span className="px-3 py-1 bg-black/85 backdrop-blur-md border border-white/10 text-[11px] font-mono uppercase tracking-wider text-white rounded">
                      RODA DE CONVERSA • MATÃO
                    </span>
                    <span className="px-2.5 py-0.5 bg-manifesto text-white font-mono text-[10px] uppercase font-bold self-start rounded">
                      CASA PIPA & RUA
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 z-20 p-3 bg-black/80 backdrop-blur-md border border-[#262626] rounded-xl flex items-center justify-between text-xs text-zinc-300">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-manifesto" />
                      <span>Espaço de debate sem hierarquias</span>
                    </div>
                    <span className="font-mono text-zinc-400 text-[11px]">MATÃO/SP</span>
                  </div>
                </div>

                {/* Linha decorativa inferior */}
                <div className="p-3 bg-[#0f0f0f] border-t border-[#262626] flex items-center justify-between text-[11px] font-mono text-zinc-400">
                  <span>COORD: 21°36&apos;12&quot;S 48°21&apos;56&quot;W</span>
                  <span className="text-manifesto font-bold">● VAMOS CONVERSAR?</span>
                </div>
              </div>

              {/* Elemento de conexão vertical brutalista */}
              <div className="hidden lg:block absolute -bottom-10 left-12 w-px h-10 bg-gradient-to-b from-manifesto to-transparent" />
            </div>
          </div>

        </div>
      </div>

      <ModalParticipar
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultTab="whatsapp"
      />
    </section>
  );
}


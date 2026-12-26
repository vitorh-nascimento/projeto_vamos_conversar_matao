"use client";

import React, { useState } from "react";
import { BookOpen, Calendar, MapPin, HelpCircle, ChevronDown, ChevronUp, Share2, Sparkles } from "lucide-react";
import { ClubeLivro } from "@/lib/types";
import { formatarData } from "@/lib/datas";
import { AvisoExemplo, SemDados } from "./EstadoDados";
import ModalParticipar from "./ModalParticipar";

interface ClubeLivroProps {
  livro: ClubeLivro | null;
  exemplo?: boolean;
}

export default function ClubeLivroSection({ livro, exemplo }: ClubeLivroProps) {
  const [expandPerguntas, setExpandPerguntas] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [copiado, setCopiado] = useState(false);

  const handleShare = () => {
    if (!livro) return;
    const onde = livro.localEncontro ? ` Local: ${livro.localEncontro}.` : "";
    const quando = livro.dataEncontro ? ` Próximo debate: ${formatarData(livro.dataEncontro)}!` : "";
    if (navigator.share) {
      navigator.share({
        title: `Clube do Livro Matão: ${livro.livro}`,
        text: `Clube do Livro debatendo "${livro.livro}"${livro.leituraSugerida ? ` (${livro.leituraSugerida})` : ""}.${onde} Vamos conversar?`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(
        `Clube do Livro Matão: ${livro.livro}.${quando}${onde}`
      );
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2500);
    }
  };

  return (
    <section id="clube-livro" className="py-16 md:py-24 bg-[#0A0A0A] border-b border-[#262626] relative overflow-hidden">
      {/* Decorative vertical grid line */}
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/5 hidden lg:block pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header da Seção */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-manifesto/15 border border-manifesto/30 text-xs font-mono text-manifesto uppercase tracking-wider mb-3">
              <BookOpen className="w-3.5 h-3.5" />
              CICLO DE LEITURA CRÍTICA
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
              Clube do Livro
            </h2>
          </div>
          <p className="text-zinc-400 text-sm md:text-base max-w-md">
            Leituras compartilhadas sem cobrança acadêmica. Todo mundo lê no seu ritmo e debate na Casa Pipa com café e acolhimento.
          </p>
        </div>

        {exemplo && <AvisoExemplo />}

        {/* Bloco Principal em Alto Contraste */}
        {!livro ? (
          <SemDados>
            O próximo livro ainda não foi publicado. Acompanhe os avisos nos canais do coletivo.
          </SemDados>
        ) : (
        <div className="bg-[#121212] border border-[#262626] rounded-2xl md:rounded-3xl p-6 sm:p-8 md:p-12 shadow-2xl relative">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            {/* Capa do Livro em Destaque (3D Book Styling Brutalist) */}
            <div className="lg:col-span-4 flex justify-center">
              <div className="relative group perspective-1000 max-w-[280px] sm:max-w-[320px] w-full">
                
                {/* 3D Book Container */}
                <div className="relative rounded-r-xl rounded-l-sm bg-gradient-to-r from-red-950 via-manifesto to-red-600 p-6 sm:p-8 shadow-[12px_18px_36px_rgba(0,0,0,0.8)] border-r-4 border-red-800 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-1">
                  
                  {/* Book spine depth highlight */}
                  <div className="absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-r from-black/60 to-transparent rounded-l-sm" />
                  
                  {/* Badge superior */}
                  <div className="text-[10px] font-mono tracking-widest text-red-200 uppercase mb-8 border-b border-white/20 pb-2">
                    {livro.cicloAtual ? "LIVRO DO CICLO" : "CLUBE DO LIVRO"} • MATÃO
                  </div>

                  {/* Título Estilizado no Livro */}
                  <div className="space-y-2 mb-12">
                    {livro.autor && (
                      <span className="block font-display text-xl sm:text-2xl font-bold tracking-wider text-red-200 uppercase">
                        {livro.autor}
                      </span>
                    )}
                    <h3 className="font-display text-2xl sm:text-3xl font-black uppercase text-white leading-none tracking-tight">
                      {livro.livro}
                    </h3>
                  </div>

                  {/* Rodapé do Livro com detalhes táteis */}
                  <div className="pt-6 border-t border-white/20 flex items-center justify-between text-[11px] font-mono text-red-100">
                    <span>{livro.localEncontro}</span>
                    <span className="px-2 py-0.5 bg-black/40 rounded text-white font-bold">2026</span>
                  </div>
                </div>

                {/* Sombra realista na base do livro */}
                <div className="w-full h-4 bg-black/70 blur-md rounded-full mt-2 -mb-2" />
              </div>
            </div>

            {/* Informações e Perguntas Norteadoras */}
            <div className="lg:col-span-8 flex flex-col justify-between">
              
              <div className="space-y-6">
                
                {/* Badges de Cronograma */}
                <div className="flex flex-wrap items-center gap-2.5">
                  {livro.cicloAtual && (
                    <span className="px-3.5 py-1.5 rounded-full bg-manifesto text-white font-bold text-xs uppercase tracking-wider">
                      Ciclo Ativo
                    </span>
                  )}
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1b1b1b] border border-[#2b2b2b] text-xs font-medium text-zinc-300">
                    <Calendar className="w-3.5 h-3.5 text-manifesto" />
                    <span>
                      {livro.dataEncontro ? formatarData(livro.dataEncontro) : "Data a confirmar"}
                    </span>
                  </div>
                  {livro.localEncontro && (
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1b1b1b] border border-[#2b2b2b] text-xs font-medium text-zinc-300">
                      <MapPin className="w-3.5 h-3.5 text-manifesto" />
                      <span>{livro.localEncontro}</span>
                    </div>
                  )}
                </div>

                {/* Título & Leitura Recomendada */}
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-2">
                    {livro.autor ? `${livro.autor}: ${livro.livro}` : livro.livro}
                  </h3>
                  {livro.leituraSugerida && (
                    <div className="inline-block px-3 py-1 bg-[#1f1f1f] border-l-4 border-manifesto text-sm font-mono text-zinc-200">
                      Leitura da Quinzena: <span className="text-white font-bold">{livro.leituraSugerida}</span>
                    </div>
                  )}
                </div>

                {/* Sinopse Curta */}
                {livro.sinopse && (
                  <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                    {livro.sinopse}
                  </p>
                )}

                {/* Accordion das Perguntas Norteadoras */}
                {livro.perguntasNorteadoras.length > 0 && (
                <div className="border border-[#262626] rounded-xl bg-[#171717] overflow-hidden">
                  <button
                    onClick={() => setExpandPerguntas(!expandPerguntas)}
                    className="w-full min-h-[44px] px-4 py-3 flex items-center justify-between text-left hover:bg-[#202020] transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <HelpCircle className="w-4 h-4 text-manifesto" />
                      <span className="font-display uppercase tracking-wide text-sm font-bold text-white">
                        Perguntas Norteadoras para o Debate ({livro.perguntasNorteadoras.length})
                      </span>
                    </div>
                    {expandPerguntas ? (
                      <ChevronUp className="w-4 h-4 text-zinc-400" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-zinc-400" />
                    )}
                  </button>

                  {expandPerguntas && (
                    <div className="px-4 pb-4 pt-2 border-t border-[#262626] space-y-3">
                      {livro.perguntasNorteadoras.map((pergunta, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-3 p-3 rounded-lg bg-[#111111] border border-[#222222] text-xs sm:text-sm text-zinc-300"
                        >
                          <span className="w-5 h-5 rounded-full bg-manifesto/20 text-manifesto flex items-center justify-center font-mono font-bold text-xs shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <span className="leading-relaxed">{pergunta}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                )}

              </div>

              {/* Botões de Ação na Base */}
              <div className="mt-8 pt-6 border-t border-[#262626] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="min-h-[44px] px-6 py-2.5 rounded-full bg-manifesto hover:bg-manifesto-hover active:scale-95 text-white font-semibold text-sm transition-all shadow-md shadow-manifesto/20 flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Participar Deste Encontro</span>
                  </button>

                  <button
                    onClick={handleShare}
                    className="min-h-[44px] px-5 py-2.5 rounded-full bg-[#1b1b1b] hover:bg-[#252525] border border-[#2c2c2c] text-zinc-200 text-sm font-medium transition-colors flex items-center justify-center gap-2"
                  >
                    <Share2 className="w-4 h-4" />
                    <span>{copiado ? "Link Copiado!" : "Compartilhar Leitura"}</span>
                  </button>
                </div>

                <div className="text-xs text-zinc-400 text-center sm:text-right font-mono">
                  {exemplo ? "Dados de exemplo" : "Sincronizado via Notion CMS"}
                </div>
              </div>

            </div>

          </div>

        </div>
        )}

      </div>

      <ModalParticipar
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultTab="livro"
      />
    </section>
  );
}


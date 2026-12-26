"use client";

import React, { useState } from "react";
import { Landmark, Calendar, ExternalLink, ArrowRight, Filter, Info, CheckCircle, Clock, Archive } from "lucide-react";
import { CamaraPauta } from "@/lib/types";
import { formatarData } from "@/lib/datas";
import { AvisoExemplo, SemDados } from "./EstadoDados";

interface CamaraSectionProps {
  pautas: CamaraPauta[];
  exemplo?: boolean;
}

export default function CamaraSection({ pautas, exemplo }: CamaraSectionProps) {
  const [selectedTema, setSelectedTema] = useState<string>("Todos");
  const [activeModalPauta, setActiveModalPauta] = useState<CamaraPauta | null>(null);

  // Extrair temas únicos
  const temas = ["Todos", ...Array.from(new Set(pautas.map((p) => p.tema)))];

  const filteredPautas =
    selectedTema === "Todos"
      ? pautas
      : pautas.filter((p) => p.tema === selectedTema);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Aprovado":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-300">
            <CheckCircle className="w-3 h-3" />
            Aprovado
          </span>
        );
      case "Em Votação":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-900 border border-amber-300">
            <Clock className="w-3 h-3 text-amber-700" />
            Em Votação
          </span>
        );
      case "Arquivado":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-zinc-200 text-zinc-700 border border-zinc-300">
            <Archive className="w-3 h-3" />
            Arquivado
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-zinc-100 text-zinc-800">
            {status}
          </span>
        );
    }
  };

  return (
    <section id="camara" className="py-16 md:py-24 bg-[#0A0A0A] border-b border-[#262626] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Cabeçalho */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-manifesto/15 border border-manifesto/30 text-xs font-mono text-manifesto uppercase tracking-wider mb-3">
              <Landmark className="w-3.5 h-3.5" />
              FISCALIZAÇÃO POPULAR E TRANSPARÊNCIA
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
              Fique por Dentro da Câmara
            </h2>
          </div>
          <p className="text-zinc-400 text-sm md:text-base max-w-md">
            As sessões dos vereadores de Matão explicadas em português claro: sem juridiquês, mostrando o impacto real no seu bolso e no seu bairro.
          </p>
        </div>

        {exemplo && <AvisoExemplo />}

        {pautas.length === 0 && (
          <SemDados>
            Ainda não há pautas da Câmara para mostrar aqui. Consulte o{" "}
            <a
              href="https://www.camaramatao.sp.gov.br"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white underline underline-offset-4"
            >
              portal oficial da Câmara de Matão
            </a>
            .
          </SemDados>
        )}

        {/* Filtros por Tema (Scroll Horizontal no Mobile para Conforto) */}
        {pautas.length > 0 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-400 mr-2 shrink-0">
            <Filter className="w-3.5 h-3.5 text-manifesto" />
            <span>Filtrar:</span>
          </div>
          {temas.map((tema) => (
            <button
              key={tema}
              onClick={() => setSelectedTema(tema)}
              className={`min-h-[40px] px-4 py-1.5 rounded-full text-xs font-medium uppercase tracking-wider transition-all whitespace-nowrap shrink-0 ${
                selectedTema === tema
                  ? "bg-manifesto text-white shadow-md shadow-manifesto/20 font-bold"
                  : "bg-[#171717] hover:bg-[#222222] text-zinc-300 border border-[#2a2a2a]"
              }`}
            >
              {tema}
            </button>
          ))}
        </div>
        )}

        {/* Grid de Cards da Câmara - Estilo Alto Contraste (Branco puro conforme Mockup) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPautas.map((pauta) => (
            <article
              key={pauta.id}
              className="bg-white text-zinc-950 rounded-2xl p-6 sm:p-7 shadow-xl border-2 border-zinc-200 hover:border-manifesto transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
            >
              <div>
                {/* Topo do Card: Tema e Status */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-2.5 py-1 rounded bg-zinc-900 text-white font-mono text-[11px] font-bold uppercase tracking-wider">
                    {pauta.tema}
                  </span>
                  {getStatusBadge(pauta.status)}
                </div>

                {/* Título da Pauta */}
                <h3 className="font-display text-xl sm:text-2xl font-black uppercase tracking-tight text-black leading-snug mb-3 group-hover:text-manifesto transition-colors">
                  {pauta.titulo}
                </h3>

                {/* Data da Sessão */}
                <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-500 mb-4 pb-3 border-b border-zinc-200">
                  <Calendar className="w-3.5 h-3.5 text-manifesto" />
                  <span>
                    Sessão da Câmara:{" "}
                    {pauta.data ? formatarData(pauta.data) : "data não informada"}
                  </span>
                </div>

                {/* Resumo Didático */}
                <p className="text-zinc-700 text-sm leading-relaxed mb-6 line-clamp-4">
                  {pauta.resumo}
                </p>

                {/* Destaque de Impacto Direto */}
                {pauta.impactoDireto && (
                  <div className="mb-6 p-3 bg-red-50 border-l-4 border-manifesto rounded-r-lg text-xs text-zinc-800">
                    <span className="font-bold text-manifesto block mb-0.5">Impacto no Cotidiano:</span>
                    {pauta.impactoDireto}
                  </div>
                )}
              </div>

              {/* Botões de Ação no Rodapé do Card */}
              <div className="pt-4 border-t border-zinc-200 flex items-center justify-between gap-2">
                <button
                  onClick={() => setActiveModalPauta(pauta)}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-zinc-900 hover:bg-manifesto active:scale-95 text-white text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5"
                >
                  <span>Tradução Didática</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                {pauta.linkOficial && (
                  <a
                    href={pauta.linkOficial}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-3 py-2 rounded-xl text-zinc-700 hover:text-manifesto hover:bg-red-50 border border-zinc-200 hover:border-manifesto/40 transition-all flex items-center gap-1.5 text-xs font-bold tracking-wide"
                    title="Acessar requerimento, matéria ou sessão na íntegra"
                  >
                    <span>Link Direto</span>
                    <ExternalLink className="w-3.5 h-3.5 text-manifesto" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Modal de Detalhe da Pauta */}
        {activeModalPauta && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setActiveModalPauta(null)}
            role="dialog"
          >
            <div
              className="bg-white text-zinc-950 w-full max-w-2xl rounded-2xl p-6 sm:p-8 shadow-2xl border-4 border-manifesto animate-in fade-in zoom-in-95 duration-150"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded bg-zinc-900 text-white font-mono text-xs font-bold uppercase">
                    {activeModalPauta.tema}
                  </span>
                  {getStatusBadge(activeModalPauta.status)}
                </div>
                <button
                  onClick={() => setActiveModalPauta(null)}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center text-zinc-600 hover:text-black text-xl font-bold"
                >
                  ✕
                </button>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-black uppercase text-black mb-3">
                {activeModalPauta.titulo}
              </h3>

              <div className="text-xs font-mono text-zinc-600 mb-6">
                Sessão da Câmara:{" "}
                {activeModalPauta.data ? formatarData(activeModalPauta.data) : "data não informada"} • Câmara Municipal de Matão
              </div>

              <div className="space-y-4 mb-8 text-sm sm:text-base leading-relaxed text-zinc-800">
                <div>
                  <h4 className="font-display uppercase font-bold text-black mb-1">
                    Tradução Cidadã da Pauta:
                  </h4>
                  <p>{activeModalPauta.resumo}</p>
                </div>

                {activeModalPauta.impactoDireto && (
                  <div className="p-4 bg-red-50 border-l-4 border-manifesto rounded-r-xl">
                    <h4 className="font-bold text-manifesto uppercase text-xs tracking-wider mb-1">
                      Por que você deve se importar?
                    </h4>
                    <p className="text-zinc-900 font-medium">
                      {activeModalPauta.impactoDireto}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-4 border-t border-zinc-200">
                {activeModalPauta.linkOficial && (
                  <a
                    href={activeModalPauta.linkOficial}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto min-h-[44px] px-6 py-2.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-900 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 border border-zinc-300 hover:border-manifesto transition-colors"
                  >
                    <span>Abrir Matéria / Vídeo Oficial</span>
                    <ExternalLink className="w-3.5 h-3.5 text-manifesto" />
                  </a>
                )}
                <button
                  onClick={() => setActiveModalPauta(null)}
                  className="w-full sm:w-auto min-h-[44px] px-6 py-2.5 rounded-xl bg-manifesto hover:bg-manifesto-hover text-white font-bold text-xs uppercase tracking-wider"
                >
                  Entendido / Fechar
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}


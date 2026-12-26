"use client";

import React, { useState } from "react";
import { Calendar, MapPin, Gamepad2, Users, Sparkles, ExternalLink, MessageCircle, Star } from "lucide-react";
import { EventoComunitario } from "@/lib/types";
import { formatarData } from "@/lib/datas";
import { AvisoExemplo, SemDados } from "./EstadoDados";

interface EventosSectionProps {
  eventos: EventoComunitario[];
  exemplo?: boolean;
}

export default function EventosSection({ eventos, exemplo }: EventosSectionProps) {
  const [localFiltro, setLocalFiltro] = useState<string>("Todos");

  const eventosFiltrados =
    localFiltro === "Todos"
      ? eventos
      : eventos.filter((e) =>
          (e.local ?? "").toLowerCase().includes(localFiltro.toLowerCase())
        );

  return (
    <section id="eventos" className="py-16 md:py-24 bg-[#0A0A0A] border-b border-[#262626] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Cabeçalho */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-manifesto/15 border border-manifesto/30 text-xs font-mono text-manifesto uppercase tracking-wider mb-3">
              <Gamepad2 className="w-3.5 h-3.5" />
              AGENDA, JUVENTUDE & CULTURA NERD
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
              Próximos Eventos & Cultura Nerd
            </h2>
          </div>
          <p className="text-zinc-400 text-sm md:text-base max-w-md">
            Da jogatina de Free Fire ao fanzine político na praça: atividades gratuitas feitas pela e para a juventude de Matão.
          </p>
        </div>

        {/* Sub-cabeçalhos de Localização estilo Mockup */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 p-4 bg-[#141414] border border-[#262626] rounded-2xl">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-manifesto" />
              <span className="font-display text-lg font-bold uppercase text-white">Casa Pipa</span>
            </div>
            <div className="hidden sm:block w-px h-5 bg-[#2a2a2a]" />
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-manifesto" />
              <span className="font-display text-lg font-bold uppercase text-white">Praça Pública</span>
            </div>
          </div>

          {/* Filtro Rápido */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setLocalFiltro("Todos")}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors ${
                localFiltro === "Todos"
                  ? "bg-manifesto text-white"
                  : "bg-[#1f1f1f] text-zinc-300 hover:text-white"
              }`}
            >
              Todos
            </button>
            <button
              onClick={() => setLocalFiltro("Casa Pipa")}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors ${
                localFiltro === "Casa Pipa"
                  ? "bg-manifesto text-white"
                  : "bg-[#1f1f1f] text-zinc-300 hover:text-white"
              }`}
            >
              Casa Pipa
            </button>
            <button
              onClick={() => setLocalFiltro("Praça")}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors ${
                localFiltro === "Praça"
                  ? "bg-manifesto text-white"
                  : "bg-[#1f1f1f] text-zinc-300 hover:text-white"
              }`}
            >
              Praças
            </button>
          </div>
        </div>

        {exemplo && <AvisoExemplo />}

        {eventosFiltrados.length === 0 && (
          <SemDados>
            {eventos.length === 0
              ? "Nenhum evento publicado. Acompanhe os avisos nos canais do coletivo."
              : "Nenhum evento neste local. Escolha “Todos” para ver a agenda completa."}
          </SemDados>
        )}

        {/* Grid de Flyers Zine / Brutalist Red Frame */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {eventosFiltrados.map((evento) => (
            <div
              key={evento.id}
              className="relative group bg-[#111111] rounded-2xl border-2 border-manifesto p-6 sm:p-8 shadow-2xl transition-all duration-300 hover:shadow-manifesto/20 hover:-translate-y-1 flex flex-col justify-between overflow-hidden"
            >
              {/* Estrelas e Stickers Decorativos Estilo Zine */}
              <div className="absolute top-3 right-4 flex items-center gap-1 text-manifesto opacity-80 pointer-events-none">
                <Star className="w-4 h-4 fill-manifesto" />
                <Star className="w-3 h-3 fill-manifesto" />
              </div>

              <div>
                {/* Local & Categoria */}
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="px-3 py-1 rounded bg-manifesto text-white font-mono text-xs font-extrabold uppercase tracking-wider">
                    {evento.local ?? "Local a confirmar"}
                  </span>
                  {evento.categoria && (
                    <span className="px-2.5 py-0.5 rounded bg-[#1e1e1e] border border-[#333333] text-zinc-300 text-xs font-mono uppercase">
                      {evento.categoria}
                    </span>
                  )}
                </div>

                {/* Título Estilo Flyer Brutalista */}
                <h3 className="font-display text-2xl sm:text-3xl font-black uppercase text-white tracking-tight leading-none mb-4 group-hover:text-red-400 transition-colors">
                  {evento.nome}
                </h3>

                {/* Data e Horário */}
                <div className="flex items-center gap-2 text-xs sm:text-sm font-mono text-manifesto font-bold mb-4 pb-3 border-b border-[#262626]">
                  <Calendar className="w-4 h-4" />
                  <span>{evento.dataHora ? formatarData(evento.dataHora) : "Data a confirmar"}</span>
                </div>

                {/* Descrição e Tagline */}
                {(evento.tagline || evento.descricao) && (
                  <p className="text-zinc-300 text-sm leading-relaxed mb-6">
                    {evento.tagline || evento.descricao}
                  </p>
                )}
              </div>

              {/* Botão de Inscrição / WhatsApp */}
              {evento.linkInscricao && (
              <div className="pt-4 border-t border-[#262626] flex items-center justify-between gap-3">
                <a
                  href={evento.linkInscricao}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[44px] px-6 py-2.5 rounded-xl bg-manifesto hover:bg-manifesto-hover active:scale-95 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md shadow-manifesto/20 transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Garantir Vaga / WhatsApp</span>
                </a>
              </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}


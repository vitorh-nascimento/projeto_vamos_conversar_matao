"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MessageCircle, Instagram, MapPin, ExternalLink, Heart, Radio, Database } from "lucide-react";
import { SituacaoDados } from "@/lib/types";
import ModalParticipar from "./ModalParticipar";

interface FooterProps {
  situacao: SituacaoDados;
}

const SITUACOES: Record<SituacaoDados, { texto: string; cor: string }> = {
  ok: { texto: "Notion CMS: Conectado", cor: "bg-emerald-500" },
  vazio: { texto: "Notion CMS: Conectado, sem conteúdo", cor: "bg-amber-500" },
  falha: { texto: "Notion CMS: Falha na consulta", cor: "bg-red-500" },
  "nao-configurado": { texto: "Notion CMS: Não configurado", cor: "bg-amber-500" },
  exemplo: { texto: "Dados de exemplo (desenvolvimento)", cor: "bg-amber-500" },
};

export default function Footer({ situacao }: FooterProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const whatsappLink =
    process.env.NEXT_PUBLIC_WHATSAPP_URL ||
    "https://chat.whatsapp.com/BI41fpXjFJ79IrVGn5u9cm";

  const instagramLink =
    process.env.NEXT_PUBLIC_INSTAGRAM_URL ||
    "https://instagram.com/vamosconversar.matao";

  return (
    <footer id="contato" className="bg-[#070707] border-t border-[#262626] text-zinc-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-[#1f1f1f]">
          
          {/* Coluna 1: Manifesto & CTA */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex flex-col items-start">
              <span className="font-display text-2xl font-black uppercase text-white tracking-tight">
                VAMOS <span className="text-manifesto">CONVERSAR?</span>
              </span>
              <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest">
                MATÃO - SP
              </span>
            </div>

            <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
              Somos uma iniciativa comunitária autônoma sediada em Matão. Pensamos a cidade a partir da juventude, da cultura popular, da leitura crítica e do acompanhamento das decisões da Câmara de Vereadores.
            </p>

            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full bg-manifesto hover:bg-manifesto-hover active:scale-95 text-white text-xs font-bold uppercase tracking-wider transition-all shadow-md shadow-manifesto/20"
            >
              Fazer Parte da Iniciativa
            </button>
          </div>

          {/* Coluna 2: Links Sociais */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Canais & Redes
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={instagramLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-white transition-colors group"
                >
                  <Instagram className="w-4 h-4 text-rose-500 group-hover:scale-110 transition-transform" />
                  <span>Instagram Oficial</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-white transition-colors group"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
                  <span>Comunidade WhatsApp</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.camaramatao.sp.gov.br"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-white transition-colors group"
                >
                  <ExternalLink className="w-4 h-4 text-zinc-400 group-hover:scale-110 transition-transform" />
                  <span>Portal Câmara Matão</span>
                </a>
              </li>
              <li>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="flex items-center gap-2 hover:text-white transition-colors group text-left"
                >
                  <Radio className="w-4 h-4 text-manifesto group-hover:scale-110 transition-transform" />
                  <span>Falar com os Organizadores</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Coluna 3: Card Cartográfico de Matão - SP */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Localização
            </h4>
            
            {/* Mini Map Card estilo Mockup */}
            <div className="relative rounded-2xl bg-[#121212] border border-[#262626] p-4 overflow-hidden group">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-manifesto/20 border border-manifesto/40 flex items-center justify-center text-manifesto shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-display text-base font-bold text-white uppercase">
                    Matão • SP
                  </div>
                  <div className="text-xs text-zinc-400">
                    Sede: Espaço Cultural Casa Pipa & Praças
                  </div>
                </div>
              </div>

              {/* Linhas técnicas de coordenadas */}
              <div className="mt-3 pt-3 border-t border-[#222222] flex items-center justify-between text-[11px] font-mono text-zinc-500">
                <span>LAT: 21°36&apos;08&quot; S</span>
                <span>LON: 48°21&apos;49&quot; W</span>
              </div>
            </div>

            {/* Notion CMS Status Pill */}
            <div className="flex items-center justify-between px-3.5 py-2 rounded-xl bg-[#111111] border border-[#222222] text-xs">
              <div className="flex items-center gap-2">
                <Database className="w-3.5 h-3.5 text-manifesto" />
                <span className="font-mono text-zinc-300">
                  {SITUACOES[situacao].texto}
                </span>
              </div>
              <span className={`w-2 h-2 rounded-full ${SITUACOES[situacao].cor}`} />
            </div>
          </div>

        </div>

        {/* Rodapé Inferior */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
          <div>
            © 2026 Vamos Conversar? Matão - SP • Iniciativa Popular Autônoma.
          </div>
          <div className="flex items-center gap-1 text-zinc-400">
            <span>Construído para a comunidade de Matão com</span>
            <Heart className="w-3.5 h-3.5 text-manifesto fill-manifesto mx-1" />
            <span>e código livre.</span>
          </div>
        </div>

      </div>

      <ModalParticipar
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultTab="whatsapp"
      />
    </footer>
  );
}


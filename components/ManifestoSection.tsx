"use client";

import React from "react";
import { Compass, Users, Sparkles, BookOpen, Flame, HeartHandshake } from "lucide-react";

export default function ManifestoSection() {
  const pilares = [
    {
      icon: Flame,
      title: "Desmistificar a Política",
      desc: "A Câmara de Vereadores não pertence aos políticos, pertence a quem pega ônibus, usa o posto e vive a cidade. Traduzimos as votações para que o povo possa cobrar de forma organizada.",
    },
    {
      icon: BookOpen,
      title: "Leitura Crítica na Casa Pipa",
      desc: "Ler clássicos não precisa ser elitista nem solitário. No Clube do Livro, cada pessoa traz suas vivências, dúvidas e leituras do mundo para enriquecer o debate com café quente.",
    },
    {
      icon: Sparkles,
      title: "Cultura Jovem e Ocupação",
      desc: "Do torneio de Free Fire na Casa Pipa ao lambe-lambe nas praças públicas de Matão: a juventude tem voz ativa para produzir arte, ocupar os espaços públicos e construir comunidade.",
    },
  ];

  return (
    <section id="manifesto" className="py-16 md:py-24 bg-[#0d0d0d] border-b border-[#262626] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-manifesto/15 border border-manifesto/30 text-xs font-mono text-manifesto uppercase tracking-wider mb-3">
            <Compass className="w-3.5 h-3.5" />
            NOSSA PROPOSTA EM MATÃO - SP
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-white mb-6">
            Por Que Criamos o &ldquo;Vamos Conversar?&rdquo;
          </h2>
          <p className="text-zinc-300 text-base sm:text-lg leading-relaxed">
            Nascemos da inquietação de jovens, trabalhadores e sonhadores de Matão que se recusaram a aceitar o isolamento. Acreditamos que uma cidade só se torna verdadeiramente justa quando seus cidadãos se encontram olho no olho para debater história, fiscalizar o poder público e cultivar a imaginação.
          </p>
        </div>

        {/* Três Pilares */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pilares.map((pilar, idx) => {
            const Icon = pilar.icon;
            return (
              <div
                key={idx}
                className="bg-[#141414] border border-[#262626] rounded-2xl p-6 sm:p-8 hover:border-manifesto transition-all duration-200 group"
              >
                <div className="w-12 h-12 rounded-xl bg-manifesto/10 border border-manifesto/30 flex items-center justify-center text-manifesto mb-6 group-hover:bg-manifesto group-hover:text-white transition-colors">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-display text-xl font-bold uppercase text-white tracking-wide mb-3">
                  {pilar.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {pilar.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Faixa de Manifesto Cívico */}
        <div className="mt-16 p-8 bg-gradient-to-r from-manifesto/20 via-zinc-900 to-black border-l-4 border-manifesto rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="font-display text-xl font-bold uppercase text-white mb-1">
              Sem vínculos partidários. 100% feito por quem vive a cidade.
            </h4>
            <p className="text-xs sm:text-sm text-zinc-400">
              Todas as nossas ações e materiais são abertos, gratuitos e colaborativos.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <span className="font-mono text-xs px-3 py-1.5 rounded-full bg-white/10 text-white border border-white/15">
              CASA PIPA • MATÃO/SP
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}


import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CamaraSection from "@/components/CamaraSection";
import ClubeLivroSection from "@/components/ClubeLivroSection";
import EventosSection from "@/components/EventosSection";
import ManifestoSection from "@/components/ManifestoSection";
import Footer from "@/components/Footer";
import {
  getCamaraPautas,
  getClubeLivroAtual,
  getEventosComunitarios,
  resumirSituacao,
} from "@/lib/notion";

// Incremental Static Regeneration (ISR) - Revalidação a cada 1 hora (3600 segundos)
export const revalidate = 3600;

export default async function HomePage() {
  // Carregamento paralelo ultra-rápido no servidor
  const [camara, clube, eventos] = await Promise.all([
    getCamaraPautas(),
    getClubeLivroAtual(),
    getEventosComunitarios(),
  ]);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F4F4F5] flex flex-col selection:bg-manifesto selection:text-white">
      {/* Header Fixo com Efeito Glassmorphism */}
      <Navbar />

      {/* Conteúdo Principal */}
      <main className="flex-1 w-full overflow-hidden">
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. Fique por Dentro da Câmara Municipal de Matão */}
        <CamaraSection pautas={camara.dados} exemplo={camara.situacao === "exemplo"} />

        {/* 3. Clube do Livro (Casa Pipa) */}
        <ClubeLivroSection livro={clube.dados} exemplo={clube.situacao === "exemplo"} />

        {/* 4. Agenda Comunitária & Cultura Nerd */}
        <EventosSection eventos={eventos.dados} exemplo={eventos.situacao === "exemplo"} />

        {/* 5. Manifesto e Pilares do Projeto */}
        <ManifestoSection />
      </main>

      {/* Rodapé com Links, Localização e Status do CMS */}
      <Footer
        situacao={resumirSituacao([camara.situacao, clube.situacao, eventos.situacao])}
      />
    </div>
  );
}


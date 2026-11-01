"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, MessageCircle, Sparkles, ChevronRight } from "lucide-react";
import ModalParticipar from "./ModalParticipar";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTab, setModalTab] = useState<"whatsapp" | "pauta" | "livro">("whatsapp");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "O Projeto", href: "#manifesto" },
    { label: "Câmara dos Vereadores", href: "#camara" },
    { label: "Clube de Leitura", href: "#clube-livro" },
    { label: "Próximos Eventos", href: "#eventos" },
    { label: "Contato", href: "#contato" },
  ];

  const handleOpenModal = (tab: "whatsapp" | "pauta" | "livro" = "whatsapp") => {
    setModalTab(tab);
    setIsModalOpen(true);
    setIsMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-[#0A0A0A]/90 backdrop-blur-md border-b border-[#262626] py-3 shadow-lg shadow-black/40"
            : "bg-[#0A0A0A]/70 backdrop-blur-sm border-b border-white/5 py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link
              href="/"
              className="group flex flex-col items-start focus:outline-none focus:ring-2 focus:ring-manifesto rounded p-1 -m-1"
            >
              <div className="flex items-center gap-1.5 font-display text-xl sm:text-2xl font-black tracking-tight text-white uppercase leading-none">
                <span>VAMOS</span>
                <span className="text-manifesto group-hover:text-red-500 transition-colors">
                  CONVERSAR?
                </span>
              </div>
              <span className="text-[10px] sm:text-xs font-mono tracking-widest text-zinc-400 group-hover:text-zinc-300 uppercase transition-colors">
                MATÃO-SP
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-zinc-300 hover:text-white transition-colors tracking-wide hover:underline decoration-manifesto underline-offset-8"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* CTA Desktop */}
            <div className="hidden md:flex items-center gap-4">
              <button
                onClick={() => handleOpenModal("whatsapp")}
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full bg-manifesto hover:bg-manifesto-hover active:scale-95 text-white text-sm font-semibold tracking-wide transition-all shadow-md shadow-manifesto/20 hover:shadow-manifesto/40"
              >
                Fazer Parte
              </button>
            </div>

            {/* Mobile Actions: WhatsApp Quick Link + Hamburger */}
            <div className="flex items-center gap-2 md:hidden">
              <button
                onClick={() => handleOpenModal("whatsapp")}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center px-3 py-2 rounded-full bg-[#1c1c1c] text-white text-xs font-medium border border-[#2c2c2c] active:bg-[#262626]"
                aria-label="Abrir WhatsApp"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400 mr-1" />
                <span>Zap</span>
              </button>

              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center p-2.5 text-zinc-300 hover:text-white rounded-lg bg-[#141414] border border-[#262626] active:bg-[#202020]"
                aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
                aria-expanded={isMenuOpen}
              >
                {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <div
          className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden border-b border-[#262626] bg-[#0d0d0d] ${
            isMenuOpen ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0 pointer-events-none"
          }`}
        >
          <div className="px-4 pt-3 pb-6 space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center justify-between min-h-[44px] px-4 py-2.5 rounded-lg text-base font-medium text-zinc-300 hover:text-white hover:bg-[#1a1a1a] transition-colors"
              >
                <span>{link.label}</span>
                <ChevronRight className="w-4 h-4 text-zinc-500" />
              </a>
            ))}

            <div className="pt-3 border-t border-[#222222] space-y-2">
              <button
                onClick={() => handleOpenModal("whatsapp")}
                className="w-full min-h-[44px] flex items-center justify-center gap-2 rounded-xl bg-manifesto hover:bg-manifesto-hover text-white text-sm font-semibold py-3 transition-colors shadow-lg shadow-manifesto/20"
              >
                <Sparkles className="w-4 h-4" />
                Fazer Parte da Comunidade
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Modal Interativo de Participação */}
      <ModalParticipar
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultTab={modalTab}
      />
    </>
  );
}


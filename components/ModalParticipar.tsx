"use client";

import React, { useState, useEffect } from "react";
import { X, MessageCircle, Instagram, BookOpen, Send, Sparkles, MapPin, CheckCircle2, CircleAlert, Loader2, ArrowRight } from "lucide-react";
import { BAIRROS, BAIRRO_NAO_INFORMADO } from "@/lib/bairros";
import { LIMITES } from "@/lib/sugestao";
import AvisoPrivacidade from "./AvisoPrivacidade";

const ERRO_SEM_CONEXAO =
  "Sua sugestão NÃO foi salva: não conseguimos falar com o servidor. Confira sua conexão e tente de novo.";

/** Lê a mensagem de erro mesmo quando a resposta não é JSON (ex.: erro da hospedagem). */
async function lerErro(res: Response): Promise<string> {
  const corpo = await res.json().catch(() => null);
  return corpo?.error || "Sua sugestão NÃO foi salva. Tente de novo mais tarde.";
}

function ErroEnvio({ mensagem }: { mensagem: string }) {
  return (
    <div
      role="alert"
      className="flex items-start gap-2 rounded-lg border border-red-500/60 bg-red-950/50 p-3 text-sm text-red-100"
    >
      <CircleAlert className="mt-0.5 w-4 h-4 shrink-0" aria-hidden="true" />
      <div>
        <p>{mensagem}</p>
        <p className="mt-1 text-red-200">O que você escreveu continua aqui.</p>
      </div>
    </div>
  );
}

interface ModalParticiparProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTab?: "whatsapp" | "pauta" | "livro";
}

export default function ModalParticipar({
  isOpen,
  onClose,
  defaultTab = "whatsapp",
}: ModalParticiparProps) {
  const [activeTab, setActiveTab] = useState<"whatsapp" | "pauta" | "livro">(defaultTab);
  const [pautaTexto, setPautaTexto] = useState("");
  const [bairro, setBairro] = useState<string>(BAIRRO_NAO_INFORMADO);
  const [livroSugestao, setLivroSugestao] = useState("");
  const [autorSugestao, setAutorSugestao] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [enviadoSucesso, setEnviadoSucesso] = useState(false);
  const [erroEnvio, setErroEnvio] = useState("");
  const [mensagemSucesso, setMensagemSucesso] = useState("");

  // Ao abrir (ou trocar a aba inicial), volta para a aba pedida. O texto digitado é mantido.
  const chaveAbertura = `${defaultTab}-${isOpen}`;
  const [aberturaAnterior, setAberturaAnterior] = useState(chaveAbertura);
  if (aberturaAnterior !== chaveAbertura) {
    setAberturaAnterior(chaveAbertura);
    setActiveTab(defaultTab);
    setEnviadoSucesso(false);
    setErroEnvio("");
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const whatsappLink =
    process.env.NEXT_PUBLIC_WHATSAPP_URL ||
    "https://chat.whatsapp.com/BI41fpXjFJ79IrVGn5u9cm";

  const instagramLink =
    process.env.NEXT_PUBLIC_INSTAGRAM_URL ||
    "https://instagram.com/vamosconversar.matao";

  const handleEnviarPauta = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pautaTexto.trim() || isSubmitting) return;

    setIsSubmitting(true);
    setErroEnvio("");
    try {
      const res = await fetch("/api/sugerir-pauta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tipo: "pauta",
          bairro,
          texto: pautaTexto.trim(),
        }),
      });

      if (res.ok) {
        setEnviadoSucesso(true);
        setMensagemSucesso(
          "Pauta registrada com sucesso na caixa de entrada do coletivo! Ela será analisada pela comissão para virar cobrança e debate na cidade."
        );
        setPautaTexto("");
        setBairro(BAIRRO_NAO_INFORMADO);
      } else {
        setErroEnvio(await lerErro(res));
      }
    } catch {
      setErroEnvio(ERRO_SEM_CONEXAO);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEnviarLivro = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!livroSugestao.trim() || isSubmitting) return;

    setIsSubmitting(true);
    setErroEnvio("");
    try {
      const res = await fetch("/api/sugerir-pauta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tipo: "livro",
          livro: livroSugestao.trim(),
          autor: autorSugestao.trim(),
        }),
      });

      if (res.ok) {
        setEnviadoSucesso(true);
        setMensagemSucesso(
          `A indicação de "${livroSugestao}" foi salva com sucesso e enviada para a curadoria do Clube do Livro da Casa Pipa!`
        );
        setLivroSugestao("");
        setAutorSugestao("");
      } else {
        setErroEnvio(await lerErro(res));
      }
    } catch {
      setErroEnvio(ERRO_SEM_CONEXAO);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm transition-opacity duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="relative flex w-full max-w-lg max-h-[calc(100dvh-2rem)] flex-col bg-[#121212] border border-[#262626] rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Botão de Fechar */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 text-zinc-400 hover:text-white rounded-full bg-[#1c1c1c] hover:bg-[#262626] transition-colors focus:outline-none focus:ring-2 focus:ring-manifesto"
          aria-label="Fechar janela"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Só o conteúdo rola: em telas pequenas, o botão de envio continua acessível */}
        <div className="overflow-y-auto overscroll-contain p-6 sm:p-8">
        {/* Cabeçalho */}
        <div className="mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-manifesto bg-manifesto/10 rounded-full border border-manifesto/30 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            VAMOS CONVERSAR? • MATÃO-SP
          </div>
          <h2 id="modal-title" className="text-2xl font-display uppercase tracking-wide text-white">
            Construa a Cidade Com a Gente
          </h2>
          <p className="text-sm text-zinc-400 mt-1">
            Espaço aberto para juventude, trabalhadores e vizinhança de Matão.
          </p>
        </div>

        {/* Abas */}
        <div className="flex border-b border-[#262626] mb-6">
          <button
            onClick={() => {
              setActiveTab("whatsapp");
              setEnviadoSucesso(false);
              setErroEnvio("");
            }}
            className={`flex-1 pb-3 text-sm font-medium transition-colors border-b-2 ${
              activeTab === "whatsapp"
                ? "border-manifesto text-white font-semibold"
                : "border-transparent text-zinc-400 hover:text-zinc-200"
            }`}
          >
            Comunidade
          </button>
          <button
            onClick={() => {
              setActiveTab("pauta");
              setEnviadoSucesso(false);
              setErroEnvio("");
            }}
            className={`flex-1 pb-3 text-sm font-medium transition-colors border-b-2 ${
              activeTab === "pauta"
                ? "border-manifesto text-white font-semibold"
                : "border-transparent text-zinc-400 hover:text-zinc-200"
            }`}
          >
            Sugerir Pauta
          </button>
          <button
            onClick={() => {
              setActiveTab("livro");
              setEnviadoSucesso(false);
              setErroEnvio("");
            }}
            className={`flex-1 pb-3 text-sm font-medium transition-colors border-b-2 ${
              activeTab === "livro"
                ? "border-manifesto text-white font-semibold"
                : "border-transparent text-zinc-400 hover:text-zinc-200"
            }`}
          >
            Clube do Livro
          </button>
        </div>

        {/* Conteúdo Aba 1: WhatsApp / Redes */}
        {activeTab === "whatsapp" && (
          <div className="space-y-4">
            <p className="text-sm text-zinc-300 leading-relaxed">
              Nossos encontros são divulgados em primeira mão nos grupos e redes sociais. Sem spam, com debates e informações transparentes sobre Matão:
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between w-full p-4 bg-emerald-950/40 hover:bg-emerald-900/50 border border-emerald-600/40 rounded-xl transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-600/20 flex items-center justify-center text-emerald-400">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="font-semibold text-white group-hover:text-emerald-300 transition-colors">
                    Grupo de WhatsApp Oficial
                  </div>
                  <div className="text-xs text-zinc-400">
                    Avisos de encontros, caronas e pautas da Câmara
                  </div>
                </div>
              </div>
              <span className="text-xs px-2.5 py-1 bg-emerald-600/30 text-emerald-300 rounded font-medium">
                Entrar
              </span>
            </a>

            <a
              href={instagramLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between w-full p-4 bg-rose-950/30 hover:bg-rose-900/40 border border-rose-600/30 rounded-xl transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-rose-600/20 flex items-center justify-center text-rose-400">
                  <Instagram className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="font-semibold text-white group-hover:text-rose-300 transition-colors">
                    Instagram @vamosconversar.matao
                  </div>
                  <div className="text-xs text-zinc-400">
                    Fotos das rodas, vídeos curtos e transmissões
                  </div>
                </div>
              </div>
              <span className="text-xs px-2.5 py-1 bg-rose-600/20 text-rose-300 rounded font-medium">
                Seguir
              </span>
            </a>

            <div className="flex items-center gap-2 pt-2 text-xs text-zinc-500">
              <MapPin className="w-4 h-4 text-manifesto" />
              <span>Sede dos encontros: Espaço Cultural Casa Pipa & Praças Públicas de Matão</span>
            </div>
          </div>
        )}

        {/* Conteúdo Aba 2: Sugerir Pauta */}
        {activeTab === "pauta" && (
          <div>
            {enviadoSucesso ? (
              <div className="space-y-5 animate-in fade-in duration-200">
                <div className="p-4 bg-emerald-950/40 border border-emerald-600/50 rounded-xl text-emerald-300 text-sm space-y-2">
                  <div className="flex items-center gap-2 font-bold text-white">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    <span>Pauta Recebida no Sistema Comunitário!</span>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                    {mensagemSucesso}
                  </p>
                </div>

                <div className="p-4 bg-[#181818] border border-[#282828] rounded-xl text-xs text-zinc-400 space-y-3">
                  <p>
                    Quer acompanhar a apuração desta cobrança de perto ou trocar uma ideia com os outros moradores de Matão?
                  </p>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-semibold text-xs"
                  >
                    <span>Entrar no Grupo de WhatsApp da Comunidade</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                <button
                  onClick={() => setEnviadoSucesso(false)}
                  className="w-full min-h-[44px] px-4 py-2.5 rounded-lg bg-[#222222] hover:bg-[#2c2c2c] text-white text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  Enviar Outra Sugestão
                </button>
              </div>
            ) : (
              <form onSubmit={handleEnviarPauta} className="space-y-4">
                <p className="text-sm text-zinc-300">
                  Qual problema no seu bairro ou na cidade precisa ser debatido e cobrado dos vereadores?
                </p>

                <div>
                  <label htmlFor="sugestao-bairro" className="block text-xs font-semibold text-zinc-400 uppercase mb-1">
                    Seu Bairro (Matão - SP)
                  </label>
                  <select
                    id="sugestao-bairro"
                    value={bairro}
                    onChange={(e) => setBairro(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#171717] border border-[#262626] rounded-lg text-white focus:outline-none focus:border-manifesto focus:ring-1 focus:ring-manifesto text-sm"
                  >
                    <option>{BAIRRO_NAO_INFORMADO}</option>
                    {BAIRROS.map((nome) => (
                      <option key={nome}>{nome}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="sugestao-texto" className="block text-xs font-semibold text-zinc-400 uppercase mb-1">
                    O que está acontecendo?
                  </label>
                  <textarea
                    id="sugestao-texto"
                    rows={3}
                    required
                    maxLength={LIMITES.texto}
                    aria-describedby="sugestao-texto-limite"
                    placeholder="Descreva a situação (ex: falta de ônibus nos domingos, iluminação na praça, falta de médico no posto...)"
                    value={pautaTexto}
                    onChange={(e) => setPautaTexto(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#262626] rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-manifesto focus:ring-1 focus:ring-manifesto text-sm"
                  />
                  <p id="sugestao-texto-limite" className="mt-1 text-right text-xs text-zinc-400">
                    {pautaTexto.length} de {LIMITES.texto} caracteres
                  </p>
                </div>

                <AvisoPrivacidade />

                {erroEnvio && <ErroEnvio mensagem={erroEnvio} />}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-[44px] flex items-center justify-center gap-2 bg-manifesto hover:bg-manifesto-hover disabled:opacity-60 text-white font-semibold rounded-lg transition-colors text-sm shadow-md shadow-manifesto/20"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Gravando no Sistema do Coletivo...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Registrar Pauta na Caixa de Entrada</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        )}

        {/* Conteúdo Aba 3: Indicar Livro */}
        {activeTab === "livro" && (
          <div>
            {enviadoSucesso ? (
              <div className="space-y-5 animate-in fade-in duration-200">
                <div className="p-4 bg-emerald-950/40 border border-emerald-600/50 rounded-xl text-emerald-300 text-sm space-y-2">
                  <div className="flex items-center gap-2 font-bold text-white">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    <span>Indicação Gravada com Sucesso!</span>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                    {mensagemSucesso}
                  </p>
                </div>

                <button
                  onClick={() => setEnviadoSucesso(false)}
                  className="w-full min-h-[44px] px-4 py-2.5 rounded-lg bg-[#222222] hover:bg-[#2c2c2c] text-white text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  Indicar Outro Livro
                </button>
              </div>
            ) : (
              <form onSubmit={handleEnviarLivro} className="space-y-4">
                <p className="text-sm text-zinc-300">
                  Quer sugerir uma leitura para as próximas rodas do Clube do Livro na Casa Pipa?
                </p>

                <div>
                  <label htmlFor="sugestao-livro" className="block text-xs font-semibold text-zinc-400 uppercase mb-1">
                    Título do Livro (até {LIMITES.livro} caracteres)
                  </label>
                  <input
                    id="sugestao-livro"
                    type="text"
                    required
                    maxLength={LIMITES.livro}
                    placeholder="Ex: Quarto de Despejo, Pedagogia do Oprimido..."
                    value={livroSugestao}
                    onChange={(e) => setLivroSugestao(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#262626] rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-manifesto focus:ring-1 focus:ring-manifesto text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="sugestao-autor" className="block text-xs font-semibold text-zinc-400 uppercase mb-1">
                    Autor(a) (até {LIMITES.autor} caracteres)
                  </label>
                  <input
                    id="sugestao-autor"
                    maxLength={LIMITES.autor}
                    type="text"
                    placeholder="Ex: Carolina Maria de Jesus, Paulo Freire..."
                    value={autorSugestao}
                    onChange={(e) => setAutorSugestao(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#171717] border border-[#262626] rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-manifesto focus:ring-1 focus:ring-manifesto text-sm"
                  />
                </div>

                <AvisoPrivacidade />

                {erroEnvio && <ErroEnvio mensagem={erroEnvio} />}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-[44px] flex items-center justify-center gap-2 bg-manifesto hover:bg-manifesto-hover disabled:opacity-60 text-white font-semibold rounded-lg transition-colors text-sm shadow-md shadow-manifesto/20"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Cadastrando Livro...</span>
                    </>
                  ) : (
                    <>
                      <BookOpen className="w-4 h-4" />
                      <span>Sugerir para a Curadoria do Clube</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        )}
        </div>
      </div>
    </div>
  );
}

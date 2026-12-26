import React from "react";
import { PRIVACIDADE } from "@/lib/privacidade";

export default function AvisoPrivacidade() {
  return (
    <section
      aria-label="Aviso de privacidade"
      className="space-y-2 rounded-lg border border-[#262626] bg-[#171717] p-3 text-xs leading-relaxed text-zinc-300"
    >
      <p className="font-semibold text-white">Seus dados</p>
      <p>
        Não escreva nome, endereço, telefone ou informação de saúde, seus ou de outras pessoas.
      </p>
      <p>
        Usamos o que você enviar para organizar as pautas e as leituras do coletivo. O texto fica
        guardado no Notion por {PRIVACIDADE.prazo}. Depois disso, vai para a lixeira do Notion, que o
        apaga definitivamente mais tarde. Responsável: {PRIVACIDADE.responsavel}.
      </p>
      <p>
        Seu endereço IP fica temporariamente na memória do servidor para evitar envios em excesso.
        Ele não vai para o Notion. A hospedagem do site pode manter registros de acesso próprios.
      </p>
      <p>Para pedir a exclusão: {PRIVACIDADE.contato}.</p>
    </section>
  );
}

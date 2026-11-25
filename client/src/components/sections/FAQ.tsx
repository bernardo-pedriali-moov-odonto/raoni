import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";

const items = [
  ["Tenho receio de a prótese ou faceta ficar artificial. Como vocês garantem naturalidade?", "A naturalidade é planejada em conjunto: forma, cor, textura e translucidez são avaliadas em relação ao seu rosto e ao sorriso. Com o laboratório Custom Smile integrado à equipe, você participa das provas antes da finalização. Cada caso tem limites e possibilidades próprios, definidos na avaliação."],
  ["Já tive uma experiência ruim com coroas ou próteses antigas. É possível refazer com segurança?", "Em muitos casos há alternativas, mas é importante entender primeiro a condição dos dentes, gengiva, implantes e mordida. A avaliação e os exames ajudam a explicar o que pode ser refeito, em que ordem e quais cuidados são necessários."],
  ["É possível realizar a reabilitação oral por etapas?", "Sim. Quando clinicamente indicado, o plano pode ser organizado em fases. A equipe conversa sobre prioridades, sequência e intervalos, para que você saiba o que esperar antes de iniciar."],
  ["Vou ficar sem dentes durante o tratamento? Como funcionam os provisórios?", "A necessidade de provisórios depende do caso e da etapa clínica. Quando indicados, eles ajudam a proteger e avaliar conforto e aparência enquanto a solução definitiva é preparada. Essa possibilidade é discutida durante o planejamento."],
  ["O tratamento dói? Como funciona a recuperação e o número de consultas?", "A experiência e a recuperação variam conforme os procedimentos envolvidos. A equipe explica os cuidados, o acompanhamento e a previsão de consultas após avaliar sua condição clínica; não há um cronograma único para todos."],
  ["Como funciona o investimento e as condições de pagamento?", "Após a avaliação diagnóstica, as opções são apresentadas com transparência, incluindo etapas e o que está contemplado. Possibilidades de parcelamento são conversadas individualmente. Não publicamos tabela de preços, pois o plano depende de cada caso."],
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return (
    <section id="faq" data-nav-theme="light" className="bg-[#faf8f5] py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-10 lg:grid-cols-[.72fr_1.28fr] lg:gap-24">
        <FadeIn className="lg:sticky lg:top-28 lg:self-start">
          <span className="editorial-label">DÚVIDAS FREQUENTES</span>
          <h2 className="section-title mt-5 text-[#1e1d1b]">Clareza antes de <span className="display-serif italic text-[#9e7d44]">qualquer decisão.</span></h2>
          <p className="mt-5 max-w-sm text-sm leading-[1.9] text-[#5c574f]">Entender as etapas também faz parte do cuidado. Se ainda tiver alguma dúvida, converse com a equipe.</p>
          <a href="#contact" className="mt-7 inline-flex border-b border-[#b8965a] pb-2 text-[9px] font-semibold uppercase tracking-[.16em] text-[#8a6d4b]">Falar com a equipe</a>
        </FadeIn>
        <div className="border-t border-[#e2d9ce]">
          {items.map(([question, answer], index) => {
            const isOpen = openIndex === index;
            return (
              <FadeIn key={question} delay={index * 0.035}>
                <div className="border-b border-[#e2d9ce]">
                  <h3>
                    <button type="button" id={`faq-trigger-${index}`} aria-expanded={isOpen} aria-controls={`faq-panel-${index}`} onClick={() => setOpenIndex(isOpen ? null : index)} className="flex w-full items-center justify-between gap-6 py-6 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#b8965a]">
                      <span className="font-serif text-lg leading-snug text-[#282521] md:text-xl">{question}</span>
                      <ChevronDown size={18} className={`shrink-0 text-[#9e7d44] transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                  </h3>
                  <div id={`faq-panel-${index}`} role="region" aria-labelledby={`faq-trigger-${index}`} hidden={!isOpen} className="pb-6 pr-10 text-sm leading-[1.9] text-[#6d665d]">{answer}</div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}

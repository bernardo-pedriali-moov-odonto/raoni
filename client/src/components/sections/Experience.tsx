import { ArrowUpRight, CircleHelp, RotateCcw, Utensils, Waves } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";

const concerns = [
  { icon: RotateCcw, title: "Troca de coroas ou próteses antigas", copy: "Peças desalinhadas, manchadas ou artificiais podem ser reavaliadas com foco em proporção e fidelidade aos dentes naturais." },
  { icon: Utensils, title: "Dentes ausentes ou dificuldade para mastigar", copy: "Reconstrução funcional com implantes e próteses planejadas para devolver estabilidade, conforto e segurança ao comer." },
  { icon: Waves, title: "Dor na mandíbula ou na mordida", copy: "Casos complexos podem exigir reequilíbrio da oclusão — a forma como os dentes se encontram ao mastigar — e cuidado articular." },
  { icon: CircleHelp, title: "Receio de repetir uma experiência ruim", copy: "Escuta ativa e transparência sobre opções, etapas, provisórios e investimento antes de qualquer decisão." },
];

export function Experience() {
  return (
    <section id="rehabilitation" data-nav-theme="light" className="bg-[#f2ede6] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="mb-12 grid gap-6 md:mb-16 md:grid-cols-[1.1fr_.7fr] md:items-end">
          <FadeIn><span className="editorial-label">PARA QUEM É A RAONI</span><h2 className="section-title mt-5 max-w-3xl text-[#1e1d1b]">Quando o objetivo não é apenas estética, mas <span className="display-serif italic text-[#9e7d44]">voltar a sorrir e mastigar</span> com segurança.</h2></FadeIn>
          <FadeIn delay={0.1}><p className="max-w-md text-sm leading-[1.9] text-[#5c574f] md:justify-self-end">Cada história começa de um jeito. O primeiro passo é entender o que incomoda, o que precisa ser cuidado e o que é importante para você.</p></FadeIn>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {concerns.map(({ icon: Icon, title, copy }, i) => (
            <FadeIn key={title} delay={i * 0.07} className="h-full">
              <article className="group h-full min-h-[260px] border border-[#e2d9ce] bg-white p-7 transition-colors duration-300 hover:border-[#b8965a] md:p-8">
                <span className="mb-12 flex h-11 w-11 items-center justify-center border border-[#e2d9ce] text-[#9e7d44] transition-colors group-hover:bg-[#18181a] group-hover:text-[#d4b87a]"><Icon size={19} strokeWidth={1.4} /></span>
                <h3 className="mb-3 font-serif text-lg leading-snug text-[#1e1d1b]">{title}</h3>
                <p className="text-xs leading-[1.85] text-[#6d665d]">{copy}</p>
                <a href="#contact" className="mt-5 inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[.16em] text-[#8a6d4b] opacity-0 transition-opacity group-hover:opacity-100 focus:opacity-100">Conversar <ArrowUpRight size={12} /></a>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

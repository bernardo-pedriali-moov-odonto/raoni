import { FormEvent, useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, Clock3, Instagram, LoaderCircle, MapPin, MessageCircle, Navigation, Phone, ShieldCheck } from "lucide-react";
import { leadInterests, leadSchema, type LeadInput } from "@shared/leads";
import { FadeIn } from "@/components/FadeIn";
import { siteConfig, whatsappLink } from "@/config/siteConfig";
import { getAttribution } from "@/lib/attribution";
import { leadRetrySeconds } from "@/lib/lead-retry";
import type { LeadPageOrigin } from "@shared/leads";

type FormState = "idle" | "sending" | "success" | "error";
const encodedAddress = encodeURIComponent(siteConfig.address.mapsQuery);
const privateCareNotice = "Atendimento exclusivamente particular. Não atendemos SUS, convênios ou planos de saúde.";
type ContactProps = { pageOrigin?: LeadPageOrigin; initialInterest?: string; whatsappMessage?: string };

function maskPhone(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length < 3) return digits ? `(${digits}` : "";
  if (digits.length < 8) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function Contact({ pageOrigin = "home", initialInterest = "", whatsappMessage }: ContactProps) {
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [interest, setInterest] = useState(initialInterest);
  const [observations, setObservations] = useState("");
  const [status, setStatus] = useState<FormState>("idle");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const formRef = useRef<HTMLFormElement>(null);
  const sendingRef = useRef(false);
  const [retryUntil, setRetryUntil] = useState(0);
  const [retrySeconds, setRetrySeconds] = useState(0);

  useEffect(() => {
    if (!retryUntil) return;
    const update = () => {
      const remaining = Math.max(0, Math.ceil((retryUntil - Date.now()) / 1000));
      setRetrySeconds(remaining);
      if (!remaining) setRetryUntil(0);
    };
    update();
    const timer = window.setInterval(update, 500);
    return () => window.clearInterval(timer);
  }, [retryUntil]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sendingRef.current || Date.now() < retryUntil) return;
    setError("");
    setFieldErrors({});
    const candidate = {
      pageOrigin,
      name,
      whatsapp: whatsapp.replace(/\D/g, ""),
      interest,
      observations: observations.trim() || undefined,
      ...getAttribution(),
    };
    const parsed = leadSchema.safeParse(candidate);
    if (!parsed.success) {
      setFieldErrors(Object.fromEntries(parsed.error.issues.map((issue) => [String(issue.path[0]), issue.message])));
      setStatus("idle");
      return;
    }
    setStatus("sending");
    sendingRef.current = true;
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ ...parsed.data, pageOrigin } as LeadInput),
      });
      const result = await response.json().catch(() => ({})) as { message?: string; retryAfterSeconds?: number };
      if (!response.ok) {
        const wait = leadRetrySeconds(response.status, response.headers.get("Retry-After"), result.retryAfterSeconds);
        setRetrySeconds(wait);
        setRetryUntil(wait ? Date.now() + wait * 1000 : 0);
        throw new Error(result.message || "Não foi possível enviar agora. Tente novamente.");
      }
      setStatus("success");
      setName("");
      setWhatsapp("");
      setInterest(initialInterest);
      setObservations("");
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Não foi possível enviar agora. Tente novamente.");
      setStatus("error");
    } finally {
      sendingRef.current = false;
    }
  }

  return (
    <section id="agendar" data-nav-theme="light" className="scroll-mt-[76px] bg-[#f2ede6] py-24 md:py-32">
      <span id="contact" aria-hidden="true" className="block scroll-mt-[76px]" />
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="mb-12 max-w-3xl"><span className="editorial-label">PRÓXIMO PASSO</span><h2 className="section-title mt-5 text-[#1e1d1b]">Agende sua avaliação <span className="display-serif italic text-[#9e7d44]">personalizada.</span></h2><p className="mt-5 text-sm leading-[1.9] text-[#5c574f]">Nossa equipe responderá diretamente para alinhar o melhor horário para sua consulta em Alphaville.</p></div>
        <div className="grid gap-4 lg:grid-cols-[1.08fr_.92fr]">
          <FadeIn>
            <div className="h-full border border-[#e2d9ce] bg-white p-6 sm:p-9 md:p-10">
              {status === "success" ? (
                <div role="status" className="flex min-h-[465px] flex-col items-center justify-center text-center">
                  <CheckCircle2 size={40} strokeWidth={1.2} className="text-[#9e7d44]" />
                  <h3 className="mt-6 display-serif text-4xl text-[#1e1d1b]">Recebemos seu contato.</h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#6d665d]">Nossa equipe retornará para conversar sobre sua avaliação.</p>
                  <button type="button" onClick={() => setStatus("idle")} className="mt-8 border-b border-[#b8965a] pb-1 text-[9px] uppercase tracking-[.16em] text-[#8a6d4b]">Enviar outra solicitação</button>
                </div>
              ) : (
                <>
                  <div className="mb-8"><p className="text-[9px] uppercase tracking-[.2em] text-[#9e7d44]">FALE COM NOSSA EQUIPE</p><h3 className="mt-3 font-serif text-2xl text-[#1e1d1b]">Conte um pouco sobre o que busca.</h3></div>
                  <form ref={formRef} onSubmit={submit} noValidate className="space-y-5">
                    <input type="hidden" name="pageOrigin" value={pageOrigin} />
                    <div>
                      <label htmlFor="lead-name" className="mb-2 block text-[9px] font-semibold uppercase tracking-[.15em] text-[#5c574f]">Nome completo *</label>
                      <input id="lead-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!fieldErrors.name} aria-describedby={fieldErrors.name ? "lead-name-error" : undefined} className="form-field" placeholder="Seu nome e sobrenome" />
                      {fieldErrors.name && <p id="lead-name-error" className="mt-1 text-xs text-[#9b3e32]">{fieldErrors.name}</p>}
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="lead-whatsapp" className="mb-2 block text-[9px] font-semibold uppercase tracking-[.15em] text-[#5c574f]">WhatsApp *</label>
                        <input id="lead-whatsapp" autoComplete="tel" inputMode="tel" value={whatsapp} onChange={(e) => setWhatsapp(maskPhone(e.target.value))} aria-invalid={!!fieldErrors.whatsapp} aria-describedby={fieldErrors.whatsapp ? "lead-phone-error" : "lead-phone-hint"} className="form-field" placeholder="(11) 99999-9999" />
                        <p id={fieldErrors.whatsapp ? "lead-phone-error" : "lead-phone-hint"} className={`mt-1 text-xs ${fieldErrors.whatsapp ? "text-[#9b3e32]" : "text-[#8a8278]"}`}>{fieldErrors.whatsapp || "Com DDD, para retorno da equipe."}</p>
                      </div>
                      <div>
                        <label htmlFor="lead-interest" className="mb-2 block text-[9px] font-semibold uppercase tracking-[.15em] text-[#5c574f]">Principal interesse *</label>
                        <select id="lead-interest" value={interest} onChange={(e) => setInterest(e.target.value)} aria-invalid={!!fieldErrors.interest} className="form-field appearance-none">
                          <option value="">Selecione uma opção</option>
                          {leadInterests.map((option) => <option key={option} value={option}>{option}</option>)}
                        </select>
                        {fieldErrors.interest && <p className="mt-1 text-xs text-[#9b3e32]">{fieldErrors.interest}</p>}
                      </div>
                    </div>
                    <div>
                      <label htmlFor="lead-observations" className="mb-2 block text-[9px] font-semibold uppercase tracking-[.15em] text-[#5c574f]">Mensagem <span className="font-normal normal-case tracking-normal">(opcional)</span></label>
                      <textarea id="lead-observations" value={observations} onChange={(e) => setObservations(e.target.value)} maxLength={2000} rows={3} className="form-field resize-y" placeholder="Se quiser, conte um pouco mais sobre sua necessidade." />
                      {fieldErrors.observations && <p className="mt-1 text-xs text-[#9b3e32]">{fieldErrors.observations}</p>}
                    </div>
                    {error && <div role="alert" className="flex items-start justify-between gap-4 border border-[#c9857b]/50 bg-[#fbf4f2] p-4 text-xs leading-relaxed text-[#80392f]"><span>{error}</span><button type="button" disabled={status === "sending" || retrySeconds > 0} onClick={() => formRef.current?.requestSubmit()} className="shrink-0 underline underline-offset-2 disabled:cursor-wait disabled:opacity-60">Tentar novamente</button></div>}
                    {retrySeconds > 0 && <p role="timer" aria-live="off" className="text-xs text-[#80392f]">Você poderá tentar novamente em {Math.floor(retrySeconds / 60)}:{String(retrySeconds % 60).padStart(2, "0")}. Seus dados foram mantidos.</p>}
                    <button type="submit" disabled={status === "sending" || retrySeconds > 0} className="flex min-h-14 w-full items-center justify-center gap-3 bg-[#18181a] px-6 text-[10px] font-semibold uppercase tracking-[.16em] text-white transition-colors hover:bg-[#9e7d44] disabled:cursor-wait disabled:opacity-70">
                      {status === "sending" ? <><LoaderCircle size={16} className="animate-spin" /> Enviando solicitação…</> : retrySeconds > 0 ? "Aguarde para tentar novamente" : <>Solicitar avaliação <ArrowRight size={14} /></>}
                    </button>
                    <p className="text-[10px] leading-relaxed text-[#827b71]">{privateCareNotice}</p>
                    <div className="flex items-start gap-2 text-[10px] leading-relaxed text-[#827b71]"><ShieldCheck size={14} className="mt-0.5 shrink-0 text-[#9e7d44]" /><span>Seus dados serão usados apenas para retorno sobre sua solicitação. Consulte a <a href="#privacy" className="underline underline-offset-2 hover:text-[#8a6d4b]">Política de Privacidade</a>. Ao enviar, você concorda em ser contatado pela equipe sobre este pedido.</span></div>
                  </form>
                  <a href={whatsappLink(whatsappMessage || siteConfig.whatsappMessages.default)} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[.15em] text-[#8a6d4b]"><MessageCircle size={15} /> Agilizar agora pelo WhatsApp <ArrowRight size={12} /></a>
                </>
              )}
            </div>
          </FadeIn>
          <FadeIn direction="left">
            <div className="flex h-full flex-col border border-[#e2d9ce] bg-[#faf8f5]">
              <div className="p-6 sm:p-8">
                <p className="text-[9px] font-semibold uppercase tracking-[.2em] text-[#9e7d44]">VISITE A CLÍNICA</p>
                <h3 className="mt-3 display-serif text-3xl text-[#1e1d1b]">Um endereço para receber você.</h3>
                <div className="mt-6 flex items-start gap-3 text-xs leading-[1.85] text-[#5c574f]"><MapPin size={16} className="mt-0.5 shrink-0 text-[#9e7d44]" /><address className="not-italic">{siteConfig.address.street}<br />{siteConfig.address.neighborhood}<br />{siteConfig.address.cityState} · {siteConfig.address.zipCode}<br /><span className="text-[#8a6d4b]">{siteConfig.address.reference}</span></address></div>
                <div className="mt-5 grid gap-3 border-t border-[#e2d9ce] pt-5 text-[11px] text-[#5c574f]">
                  <a href={`tel:+${siteConfig.whatsappNumber}`} className="flex items-center gap-3 hover:text-[#8a6d4b]"><Phone size={14} className="text-[#9e7d44]" />{siteConfig.whatsappDisplay}</a>
                  <a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-[#8a6d4b]"><Instagram size={14} className="text-[#9e7d44]" />{siteConfig.instagramHandle}</a>
                  <div className="flex items-start gap-3"><Clock3 size={14} className="mt-0.5 text-[#9e7d44]" /><span>{siteConfig.openingHours}</span></div>
                </div>
              </div>
              <div className="min-h-[250px] flex-1 border-t border-[#e2d9ce]">
                <iframe title="Mapa da Raoni Odontologia Estética em Alphaville" src={`https://www.google.com/maps?q=${encodedAddress}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-full min-h-[250px] w-full border-0" />
              </div>
              <a href={`https://www.google.com/maps/dir/?api=1&destination=${encodedAddress}`} target="_blank" rel="noreferrer" className="flex min-h-12 items-center justify-center gap-3 bg-[#18181a] px-5 text-[9px] font-semibold uppercase tracking-[.16em] text-white transition-colors hover:bg-[#9e7d44]"><Navigation size={14} /> Abrir rotas no Google Maps</a>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

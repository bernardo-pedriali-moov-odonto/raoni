export function Hero() {
  return (
    <section
      id="hero"
      data-nav-theme="light"
      className="bg-[#FAF8F5] px-4 pb-7 pt-[96px] sm:px-8 sm:pb-9 md:pt-[100px] lg:px-10"
    >
      <div className="mx-auto max-w-[1440px]">
        <img
          src="/images/clinica-planejamento.jpg"
          alt="Sala de planejamento da clínica Raoni, em Alphaville."
          loading="eager"
          className="h-[min(58vh,560px)] min-h-[300px] w-full rounded-[1.25rem] object-cover object-center sm:rounded-[1.75rem] md:h-[min(66vh,720px)] md:min-h-[440px]"
        />
      </div>
    </section>
  );
}

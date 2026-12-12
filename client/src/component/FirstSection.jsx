import portrait from '../../assets/self.png'

export default function FirstSection() {
  return (
    <section id="Home" className="border-b border-line bg-[#f3f2ed] bg-[radial-gradient(ellipse_at_80%_15%,#e7f1d7,transparent_48%)]">
      <div className="page-width grid items-center gap-[clamp(30px,6vw,85px)] py-[clamp(48px,8vw,104px)] sm:grid-cols-[1.1fr_.9fr] lg:grid-cols-[1fr_.72fr]">
        <div className="min-w-0">
          <p className="eyebrow"><span className="size-2 rounded-full bg-[#588448]" /> Web developer</p>
          <h1 className="text-[clamp(3.2rem,8vw,6.6rem)] leading-none tracking-[-.075em]">Hi, I’m Rohit <span className="block text-pine">Ritthe.</span></h1>
          <p className="mt-5 max-w-[37ch] text-[clamp(1rem,2vw,1.15rem)] leading-relaxed text-muted">I build responsive websites and full-stack applications with React, Node.js, and JavaScript.</p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <a href="#Projects" className="button btn-primary">View projects <span aria-hidden="true">↓</span></a>
            <a href="https://github.com/Ritthe28" target="_blank" rel="noreferrer" className="button btn-secondary">GitHub <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="w-[min(72%,300px)] rounded-[28px] border border-line bg-white p-3 shadow-xl sm:w-full sm:max-w-[410px] sm:justify-self-end">
          <img className="aspect-square w-full rounded-[18px] bg-[#e7eddf] object-contain" src={portrait} alt="Rohit Ritthe" fetchPriority="high" />
        </div>
      </div>
    </section>
  )
}

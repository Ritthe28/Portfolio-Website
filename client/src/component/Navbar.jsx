export default function Navbar() {
  return (
    <header className="site-header">
      <div className="page-width flex min-h-[60px] items-center justify-between gap-2.5 sm:min-h-[74px] sm:gap-4">
        <a className="brand" href="#Home"><span className="brand-mark" aria-hidden="true">RR</span> <span className="max-[400px]:hidden">Rohit Ritthe</span></a>
        <nav className="flex items-center gap-3 text-xs font-semibold sm:gap-8 sm:text-sm [&_a:hover]:underline" aria-label="Main navigation">
          <a href="#Projects">Projects</a>
          <a href="#Credentials">Credentials</a>
          <a href="#Contact" className="whitespace-nowrap">Contact <span aria-hidden="true">↗</span></a>
        </nav>
      </div>
    </header>
  )
}

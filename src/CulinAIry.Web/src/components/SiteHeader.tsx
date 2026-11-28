function SiteHeader() {
  return (
    <header className="w-full border-b border-white/10 bg-charcoal">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        {/* Brand */}
        <a href="/" className="font-serif text-2xl font-bold tracking-wide">
          Culin<span className="text-ember">AI</span>ry
        </a>

        {/* Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <a href="#discover" className="text-sm text-[#C8C4BC] transition-colors hover:text-ember">
            Discover
          </a>

          <a href="#how-it-works" className="text-sm text-[#C8C4BC] transition-colors hover:text-ember">
            How it works
          </a>

                    <a href="#about" className="text-sm text-[#C8C4BC] transition-colors hover:text-ember">
            About Us
          </a>
        </nav>

        {/* Account entry */}
        <a
          href="#enter-kitchen"
          className="rpimded-lg bg-copper px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ember">
            Enter the Kitchen
          </a>
      </div>
    </header>
  )
}

export default SiteHeader
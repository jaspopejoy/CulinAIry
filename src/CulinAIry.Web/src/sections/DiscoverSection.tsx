function DiscoverSection() {
  return (
    <section id="discover" className="bg-[#292825] px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 max-w-2xl">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-copper">
            Discover CulinAIry
          </p>

          <h2 className="mb-6 font-serif text-4xl font-semibold sm:text-5xl">
            Your Kitchen.
            <span className="text-ember">Reimagined.</span>
          </h2>

          <p className="text-lg leading-relaxed text-[#C8C4BC]">
            Great cooking begins with more than a recipe. CulinAIry brings your
            ingredients, creatifity, and kitchen planning together in one
            intelligent space.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          <article className="rounded-xl border border-white/10 bg-charcoal p-8 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            {" "}
            <h3 className="mb-4 font-serif text-2xl text-ember">Create</h3>
            <p className="leading-relaxed text-[#C8C4BC]">
              explore recipes, experiment with ingredients, and bring new
              culinary ideas to life.
            </p>
          </article>

          <article className="rounded-xl border border-white/10 bg-charcoal p-8 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            {" "}
            <h3 className="mb-4 font-serif text-2xl text-ember">Organize</h3>
            <p className="leading-relaxed text-[#C8C4BC]">
              Keep track of your pantry, manage your personal cookbook, and make
              every ingredient count.
            </p>
          </article>

          <article className="rounded-xl border border-white/10 bg-charcoal p-8 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            {" "}
            <h3 className="mb-4 font-serif text-2xl text-ember">Plan</h3>
            <p className="leading-relaxed text-[#C8C4BC]">
              Coordinate meals, dietary preferences, and nutritional goals with
              a plan that works for you.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

export default DiscoverSection;

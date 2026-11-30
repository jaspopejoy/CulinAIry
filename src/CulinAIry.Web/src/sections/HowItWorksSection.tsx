/**
 * HowItWorksSection
 *
 * Explains the three core stages of the CulinAIry experience:
 * organizing your kitchen, discovering culinary inspiration,
 * and bringing meal plans to life.
 */

function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-[#292825] px-6 py-24">
      <div className="mx-auto max-w-7xl">
        {/* Section Introduction */}
        <div className="mb-16 max-w-2xl">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-copper">
            How It Works
          </p>

          <h2 className="mb-6 font-serif text-4xl font-semibold sm:text-5xl">
            From your kitchen
            <span className="text-ember"> to your table.</span>
          </h2>

          <p className="text-lg leading-relaxed text-[#C8C4BC]">
            CulinAIry brings your ingredients, culinary creativity, and everyday
            meal planning together in one intelligent kitchen experience.
          </p>

          <div className="mt-8 h-px w-95 bg-linear-to-r from-[#77736D] to-transparent" />
        </div>

        {/* Three stages of the CulinAIry experience */}
        <div className="grid items-stretch gap-8 md:grid-cols-3">
          {" "}
          {/* Stage 1: Know Your Kitchen */}
          <article className="relative rounded-xl border border-[#665344] bg-charcoal p-9 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            {" "}
            <span className="mb-6 block font-serif text-5xl font-bold text-copper/55">
              01
            </span>
            <h3 className="mb-4 font-serif text-2xl font-semibold text-ember">
              Know Your Kitchen
            </h3>
            <p className="max-w-sm leading-7 text-[#BDB8AF]">
              {" "}
              Build your pantry, organize your ingredients, and establish your
              dietary preferences and nutritional goals.
            </p>
          </article>
          {/* Stage 2: Find Your Inspiration */}
          <article className="relative rounded-xl border border-[#665344] bg-charcoal p-9 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            {" "}
            <span className="mb-6 block font-serif text-5xl font-bold text-copper/55">
              02
            </span>
            <h3 className="mb-4 font-serif text-2xl font-semibold text-ember">
              Find Your Inspiration
            </h3>
            <p className="max-w-sm leading-7 text-[#BDB8AF]">
              {" "}
              Discover recipes, explore ingredient combinations, and create
              meals that fit your tastes and what you have available.
            </p>
          </article>
          {/* Stage 3: Make It Happen */}
          <article className="relative rounded-xl border border-[#665344] bg-charcoal p-9 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            {" "}
            <span className="mb-6 block font-serif text-5xl font-bold text-copper/55">
              03
            </span>
            <h3 className="mb-4 font-serif text-2xl font-semibold text-ember">
              Make It Happen
            </h3>
            <p className="max-w-sm leading-7 text-[#BDB8AF]">
              {" "}
              Plan meals, keep track of nutrition, organize your cookbook, and
              build smarter shopping lists.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

export default HowItWorksSection;

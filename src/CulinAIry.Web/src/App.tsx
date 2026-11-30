import SiteHeader from "./components/SiteHeader";
import DiscoverSection from "./sections/DiscoverSection";
import HowItWorksSection from "./sections/HowItWorksSection";

function App() {
  return (
    <div className="min-h-screen bg-charcoal text-[#F4F1EB]">
      <SiteHeader />

      <main className="relative flex min-h-[calc(100vh-81px)] flex-col items-center justify-center bg-linear-to-b from-charcoal via-charcoal to-[#292825] px-6">
        {" "}
        <div className="max-w-2xl text-center">
          <p className="mb-6 font-sans text-sm uppercase tracking-[0.35em] text-copper">
            Intelligence Meets Culinary Creativity
          </p>

          <h1 className="mb-6 font-serif text-5xl font-semibold sm:text-6xl">
            Welcome to <span className="text-ember">CulinAIry</span>
          </h1>

          <p className="mb-10 font-sans text-lg leading-relaxed text-[#C8C4BC]">
            Where ingredients become inspiration, creativity meets intelligence,
            and every great meal begins with an idea.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#enter-kitchen"
              className="rounded-lg bg-copper px-8 py-3 font-semibold text-white transition-colors hover:bg-ember"
            >
              Enter the Kitchen
            </a>

            <a
              href="#discover"
              className="rounded-lg border border-[#77736D] px-8 py-3 font-semibold text-[#F4F1EB] transition-colors hover:border-ember"
            >
              Explore
            </a>
          </div>

          <p className="mt-12 font-serif italic text-[#A9A39A]">
            Imagine. Create. Compete. Savor.
          </p>
        </div>
      </main>

      <DiscoverSection />
      <HowItWorksSection />
    </div>
  );
}

export default App;

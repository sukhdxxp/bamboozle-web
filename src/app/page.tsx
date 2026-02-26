import Link from "next/link";

function HeroSection() {
  return (
    <section className="relative overflow-hidden px-6 pt-24 pb-20 md:pt-32 md:pb-28">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 h-[500px] w-[500px] rounded-full bg-accent/10 blur-[120px]" />
      </div>
      <div className="mx-auto max-w-3xl text-center">
        <div className="mb-6 inline-block rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm font-medium text-accent-light">
          Multiplayer Trivia Bluffing Game
        </div>
        <h1 className="text-5xl font-extrabold tracking-tight md:text-7xl">
          Bluff. Guess.{" "}
          <span className="text-accent">Bamboozle.</span>
        </h1>
        <p className="mt-6 text-lg text-text-secondary md:text-xl leading-relaxed max-w-2xl mx-auto">
          The party trivia game where making up fake answers is just as
          important as knowing the real ones. Fool your friends, score points,
          and claim the crown.
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="#"
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-8 py-4 text-lg font-bold text-bg transition hover:bg-accent-light"
          >
            <GooglePlayIcon />
            Get it on Google Play
          </a>
        </div>
        <p className="mt-4 text-sm text-text-muted">
          Free to play &middot; Android &middot; iOS coming soon
        </p>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const steps = [
    {
      number: "1",
      emoji: "🎯",
      title: "A trivia question appears",
      description:
        "Everyone sees the same question from a chosen category — Movies, Science, Sports, and more.",
    },
    {
      number: "2",
      emoji: "✍️",
      title: "Make up a fake answer",
      description:
        "Write a convincing fake answer that could fool the other players. Creativity wins!",
    },
    {
      number: "3",
      emoji: "🗳️",
      title: "Vote for the real one",
      description:
        "All fake answers are shuffled with the real answer. Pick the one you think is correct.",
    },
    {
      number: "4",
      emoji: "🏆",
      title: "Score & celebrate",
      description:
        "Earn points for guessing right AND for every player your fake answer fools.",
    },
  ];

  return (
    <section id="how-it-works" className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center text-3xl font-bold md:text-4xl">
          How It Works
        </h2>
        <p className="mt-4 text-center text-text-secondary text-lg max-w-2xl mx-auto">
          Simple to learn, impossible to put down. Each game takes just a few
          minutes.
        </p>
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.number}
              className="group relative rounded-2xl border border-border bg-bg-card p-6 transition hover:border-accent/40 hover:bg-bg-card-hover"
            >
              <div className="mb-4 text-4xl">{step.emoji}</div>
              <div className="mb-2 text-sm font-semibold text-accent">
                Step {step.number}
              </div>
              <h3 className="text-lg font-bold">{step.title}</h3>
              <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  const features = [
    {
      emoji: "⚡",
      title: "Real-Time Multiplayer",
      description:
        "Play with 2–8 friends in real time. No waiting around — everyone plays every round simultaneously.",
    },
    {
      emoji: "🎲",
      title: "2,000+ Questions",
      description:
        "12 categories including Movies, Science, History, Pop Culture, and more. Never the same game twice.",
    },
    {
      emoji: "⚙️",
      title: "Customizable Games",
      description:
        "The host controls everything — rounds, timers, and categories. Quick 5-round blitz or epic 20-round showdown.",
    },
    {
      emoji: "😈",
      title: "Double Scoring",
      description:
        "Points for correct guesses AND for fooling others. The best bluffers rise to the top.",
    },
    {
      emoji: "🔗",
      title: "Easy Room Codes",
      description:
        "Share a simple 6-character code to join. No friend lists, no accounts to follow — just jump in.",
    },
    {
      emoji: "🏅",
      title: "Lifetime Leaderboard",
      description:
        "Your points carry across games. Build your reputation as the ultimate bamboozler.",
    },
  ];

  return (
    <section id="features" className="px-6 py-20 md:py-28 bg-bg-card/30">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center text-3xl font-bold md:text-4xl">
          Why You&apos;ll Love It
        </h2>
        <p className="mt-4 text-center text-text-secondary text-lg max-w-2xl mx-auto">
          Built for laughs, designed for parties, and powered by your
          imagination.
        </p>
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-border bg-bg-card p-6 transition hover:border-accent/40"
            >
              <div className="mb-3 text-3xl">{feature.emoji}</div>
              <h3 className="text-lg font-bold">{feature.title}</h3>
              <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CategoriesSection() {
  const categories = [
    "🎬 Movies",
    "🎵 Songs",
    "🏀 Sports",
    "🔬 Science",
    "📜 History",
    "🌍 Geography",
    "🍕 Food & Drink",
    "🐾 Animals",
    "🌟 Pop Culture",
    "📚 Literature",
    "💻 Technology",
    "🧠 General Knowledge",
  ];

  return (
    <section className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-3xl font-bold md:text-4xl">12 Categories</h2>
        <p className="mt-4 text-text-secondary text-lg">
          Something for everyone — pick a category and start bluffing.
        </p>
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {categories.map((cat) => (
            <span
              key={cat}
              className="rounded-full border border-border bg-bg-card px-5 py-2.5 text-sm font-medium transition hover:border-accent/40 hover:bg-bg-card-hover"
            >
              {cat}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-3xl rounded-3xl border border-accent/20 bg-gradient-to-br from-bg-card to-bg-card-hover p-10 text-center md:p-16">
        <h2 className="text-3xl font-bold md:text-4xl">
          Ready to <span className="text-accent">Bamboozle</span>?
        </h2>
        <p className="mt-4 text-text-secondary text-lg">
          Grab your friends, pick a category, and see who&apos;s the best
          bluffer.
        </p>
        <div className="mt-8">
          <a
            href="#"
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-8 py-4 text-lg font-bold text-bg transition hover:bg-accent-light"
          >
            <GooglePlayIcon />
            Download Free on Google Play
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border px-6 py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <div className="text-lg font-bold">
            Bamboozle<span className="text-accent">.</span>
          </div>
          <p className="mt-1 text-sm text-text-muted">
            &copy; {new Date().getFullYear()} Bamboozle. All rights reserved.
          </p>
        </div>
        <div className="flex gap-6 text-sm text-text-secondary">
          <Link href="/privacy" className="transition hover:text-accent">
            Privacy Policy
          </Link>
          <a
            href="mailto:support@bamboozle.cloud"
            className="transition hover:text-accent"
          >
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}

function GooglePlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
      <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199l2.302 2.302a1 1 0 010 1.38l-2.302 2.302L15.395 12l2.303-2.492zM5.864 2.658L16.8 9.99l-2.302 2.302-8.635-8.635z" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen">
      <nav className="fixed top-0 z-50 w-full border-b border-border/50 bg-bg/80 backdrop-blur-lg">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="text-xl font-bold">
            Bamboozle<span className="text-accent">.</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-text-secondary">
            <a href="#how-it-works" className="hidden transition hover:text-accent sm:block">
              How It Works
            </a>
            <a href="#features" className="hidden transition hover:text-accent sm:block">
              Features
            </a>
            <a
              href="#"
              className="rounded-lg bg-accent px-4 py-2 text-sm font-bold text-bg transition hover:bg-accent-light"
            >
              Download
            </a>
          </div>
        </div>
      </nav>
      <HeroSection />
      <HowItWorksSection />
      <FeaturesSection />
      <CategoriesSection />
      <CTASection />
      <Footer />
    </main>
  );
}

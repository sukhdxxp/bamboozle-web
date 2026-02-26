import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — Bamboozle",
  description: "Privacy policy for the Bamboozle party trivia game.",
};

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen">
      <nav className="fixed top-0 z-50 w-full border-b border-border/50 bg-bg/80 backdrop-blur-lg">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-xl font-bold">
            Bamboozle<span className="text-accent">.</span>
          </Link>
        </div>
      </nav>

      <article className="mx-auto max-w-3xl px-6 pt-28 pb-20">
        <h1 className="text-4xl font-bold">Privacy Policy</h1>
        <p className="mt-2 text-text-muted text-sm">
          Last updated: February 26, 2026
        </p>

        <div className="mt-10 space-y-8 text-text-secondary leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-text-primary">
              Overview
            </h2>
            <p className="mt-3">
              Bamboozle (&quot;the App&quot;) is a free multiplayer trivia game.
              We respect your privacy and are committed to being transparent
              about the data we collect. This policy explains what information
              we gather, why we need it, and how we protect it.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-text-primary">
              Information We Collect
            </h2>
            <div className="mt-3 space-y-4">
              <div>
                <h3 className="font-medium text-text-primary">
                  Account Information
                </h3>
                <p className="mt-1">
                  When you sign in with Google or Apple, we receive your name
                  and email address from your chosen provider. We use this
                  solely to create and manage your account.
                </p>
              </div>
              <div>
                <h3 className="font-medium text-text-primary">
                  Profile Information
                </h3>
                <p className="mt-1">
                  We generate a random avatar for your profile automatically.
                  Your display name and avatar are visible to other players
                  during games.
                </p>
              </div>
              <div>
                <h3 className="font-medium text-text-primary">Game Data</h3>
                <p className="mt-1">
                  We store your submitted answers, votes, and scores to run the
                  game and maintain your lifetime points. This data is tied to
                  your player profile.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-text-primary">
              Information We Do Not Collect
            </h2>
            <ul className="mt-3 list-inside list-disc space-y-1.5">
              <li>We do not collect your location</li>
              <li>We do not access your contacts or phone data</li>
              <li>We do not track you across other apps or websites</li>
              <li>We do not sell or share your data with advertisers</li>
              <li>We do not use analytics or tracking SDKs</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-text-primary">
              How We Use Your Information
            </h2>
            <ul className="mt-3 list-inside list-disc space-y-1.5">
              <li>To create and authenticate your account</li>
              <li>To display your name and avatar during games</li>
              <li>To track your scores and lifetime points</li>
              <li>To operate the multiplayer game in real time</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-text-primary">
              Data Storage & Security
            </h2>
            <p className="mt-3">
              Your data is stored securely on{" "}
              <a
                href="https://supabase.com"
                className="text-accent hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Supabase
              </a>
              , a hosted PostgreSQL platform with encryption at rest and in
              transit. Authentication is handled through Supabase Auth using
              industry-standard OAuth protocols.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-text-primary">
              Third-Party Services
            </h2>
            <p className="mt-3">We use the following third-party services:</p>
            <ul className="mt-3 list-inside list-disc space-y-1.5">
              <li>
                <strong>Supabase</strong> — database, authentication, and
                real-time functionality
              </li>
              <li>
                <strong>Google Sign-In / Apple Sign-In</strong> — account
                authentication
              </li>
              <li>
                <strong>DiceBear</strong> — random avatar generation (no
                personal data sent)
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-text-primary">
              Children&apos;s Privacy
            </h2>
            <p className="mt-3">
              Bamboozle is intended for users aged 13 and older. We do not
              knowingly collect personal information from children under 13. If
              you believe a child under 13 has provided us with personal data,
              please contact us and we will delete it promptly.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-text-primary">
              Your Rights
            </h2>
            <p className="mt-3">You can:</p>
            <ul className="mt-3 list-inside list-disc space-y-1.5">
              <li>Request a copy of your data</li>
              <li>Request deletion of your account and all associated data</li>
              <li>
                Sign out at any time — your data remains but is not actively
                used until you sign back in
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-text-primary">
              Ads & Monetization
            </h2>
            <p className="mt-3">
              Bamboozle does not display ads and does not sell your data. The
              app is free to play.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-text-primary">
              Changes to This Policy
            </h2>
            <p className="mt-3">
              If we make changes to this privacy policy, we will update the
              &quot;Last updated&quot; date at the top of this page. We
              encourage you to review this page periodically.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-text-primary">
              Contact Us
            </h2>
            <p className="mt-3">
              If you have questions about this privacy policy or want to
              exercise your data rights, email us at{" "}
              <a
                href="mailto:support@bamboozle.cloud"
                className="text-accent hover:underline"
              >
                support@bamboozle.cloud
              </a>
              .
            </p>
          </section>
        </div>
      </article>

      <footer className="border-t border-border px-6 py-10">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <Link href="/" className="text-lg font-bold">
              Bamboozle<span className="text-accent">.</span>
            </Link>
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
    </main>
  );
}

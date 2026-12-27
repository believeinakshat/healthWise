import { Check } from "@/components/Check";
import { Header } from "@/components/Header";
import { Logo } from "@/components/Logo";
import { CardOr } from "@/components/Play";
import { Source } from "@/components/Source";

const page = "mx-auto w-[min(1160px,100%-32px)]";

export default function Page() {
  return (
    <CardOr>
      <Header />
      <main className={`${page} relative`}>
        <Logo className="watermark hero" />
        <h1 className="max-w-[20ch] text-[clamp(2.1rem,5vw,3.6rem)] leading-[1.08] font-bold tracking-tight">Know your risk before you feel it</h1>
        <p className="mt-4 max-w-[56ch] text-lg text-(--muted)">
          Three quick checks for type 2 diabetes, heart disease and stroke, and kidney disease. You don&apos;t need a blood test, and your answers stay on this device.
        </p>
        <Check />
      </main>

      <footer className={`${page} mt-14 border-t border-(--line) pt-10 pb-12`}>
        <h2 id="accuracy" className="scroll-mt-6">How accurate is this?</h2>
        <p className="mt-3 max-w-[70ch]">These checks can&apos;t diagnose you. They only estimate your risk. You can score low and still get ill, or score high and stay well, so see a doctor if something worries you.</p>
        <div className="mt-6 grid gap-8 md:grid-cols-3">
          <div>
            <h3>Type 2 diabetes</h3>
            <p className="mt-2 text-(--muted)">
              <Source href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6887494/">In Norway</Source>, about 14 in 100 people who scored 15 or more were on diabetes medicine within 10 years. That&apos;s far fewer than the 33 or more shown here. And of everyone who ended up on it, 62 in 100 had scored under 15.
            </p>
          </div>
          <div>
            <h3>Heart and stroke</h3>
            <p className="mt-2 text-(--muted)">
              Take one person who had a heart or artery problem and one who didn&apos;t. <Source href="https://pubmed.ncbi.nlm.nih.gov/29045312/">In a study of 11,601 Americans</Source>, this check gave the first person the higher risk about 75 times in 100 for women and 67 for men. Guessing would get 50.
            </p>
          </div>
          <div>
            <h3>Chronic kidney disease</h3>
            <p className="mt-2 text-(--muted)">
              <Source href="https://pubmed.ncbi.nlm.nih.gov/17325299/">In the original American study</Source>, it caught about 9 in 10 people with chronic kidney disease. But only about 1 in 5 people with a high score really had it.
            </p>
          </div>
        </div>
        <p className="mt-8 max-w-[70ch]">The tests were built in Finland and the United States, so they may be less accurate for people from other places and backgrounds. They aren&apos;t meant for anyone under 18 or pregnant.</p>
        <p className="mt-3 max-w-[70ch] text-(--muted)">HealthWise gives general information, not medical advice. Everything is worked out in your browser, and your answers aren&apos;t saved or sent.</p>
        <Logo className="watermark foot" />
      </footer>
    </CardOr>
  );
}

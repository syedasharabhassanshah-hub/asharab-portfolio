import { site } from "@/lib/site";
import Reveal from "@/components/ui/Reveal";

const packages = [
  {
    name: "Website check & fix",
    price: "£250–£400",
    unit: "fixed, agreed up front",
    fit: "For a practice whose site works but is missing what the regulator asks for.",
    delivery: "Done in 2 to 3 working days, on your current website",
    features: [
      "A free one-page check of your site first, so you see exactly what is missing",
      "GDC numbers and complaints route, CQC rating widget, or ASA-safe wording, depending on your practice",
      "Fix the \"Not Secure\" warning, Google description and booking button",
      "You approve every change before it goes live, and pay once you are happy",
    ],
  },
  {
    name: "New practice website",
    price: "from £1,200",
    unit: "fixed quote after a short call",
    fit: "For a practice that wants a site built like the examples above.",
    delivery: "Live in 2 to 4 weeks",
    features: [
      "Treatment and fee pages patients can actually understand",
      "Team with registration numbers, complaints and regulator details built in",
      "Online booking linked to the system you already use",
      "Fast on phones, set up for local Google searches, 12 months of hosting included",
    ],
  },
  {
    name: "Care plan",
    price: "£40",
    unit: "a month, cancel any time",
    fit: "For practices that want the site kept right without thinking about it.",
    delivery: "Changes usually done within 2 working days",
    features: [
      "Hosting, security updates and backups",
      "Fee, team and opening-hours changes when you need them",
      "A fresh compliance check every year, when guidance changes",
    ],
  },
];

export default function Clinics() {
  return (
    <section id="clinics" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-[86rem] px-6 lg:px-10">
        <div className="max-w-3xl">
          <h2 className="type-section">For dental, GP and therapy practices</h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
            Dentists, private GPs, NHS surgeries, physios, chiropractors and
            osteopaths. Your website has to win patients and meet the GDC, CQC
            or ASA rules at the same time. I start with a free check of your
            current site, so you know what is missing before you spend anything.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {packages.map((pack) => (
            <Reveal key={pack.name}>
              <div className="flex h-full flex-col rounded-xl border border-ink-line bg-ink-raised p-8">
                <h3 className="font-display text-xl font-semibold tracking-tight">
                  {pack.name}
                </h3>
                <p className="mt-4 font-display text-4xl font-bold tracking-tight text-signal">
                  {pack.price}
                </p>
                <p className="mt-1 text-xs text-muted">{pack.unit}</p>
                <p className="mt-5 text-[0.95rem] leading-relaxed text-bone/80">
                  {pack.fit}
                </p>

                <ul className="mb-8 mt-6 flex flex-col gap-3">
                  {pack.features.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-sm leading-snug text-bone/75"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[0.55em] h-px w-4 shrink-0 bg-signal/70"
                      />
                      {item}
                    </li>
                  ))}
                </ul>

                <p className="mt-auto border-t border-ink-line pt-5 text-xs text-bone/60">
                  {pack.delivery}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a
            href={`mailto:${site.email}?subject=${encodeURIComponent(
              "Free website check for our practice",
            )}`}
            className="rounded-full bg-signal px-8 py-3.5 text-sm font-semibold text-ink transition-transform duration-300 hover:-translate-y-0.5"
          >
            Ask for a free website check
          </a>
          <p className="text-sm text-muted">
            Send your practice name and web address. You get a one-page check
            back, free, with no obligation.
          </p>
        </div>
      </div>
    </section>
  );
}

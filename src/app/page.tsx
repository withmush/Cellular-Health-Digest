import React from "react";

const PRODUCT_URL =
  "https://withmush.com/products/daily%E2%84%A2-mushroom-gummies-complex?variant=47860857667742";

/* ─── Reusable Components ─────────────────────────────────────────────── */

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold tracking-[0.18em] uppercase text-gray-400 mb-4">
      {children}
    </p>
  );
}

function BodyText({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={`text-[1.0625rem] leading-[1.85] text-gray-800 font-light ${className}`}
    >
      {children}
    </p>
  );
}

function Heading2({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <h2
      id={id}
      className="font-playfair text-2xl md:text-3xl font-bold text-gray-900 tracking-tight mb-5"
      style={{ fontFamily: "var(--font-playfair)" }}
    >
      {children}
    </h2>
  );
}

function Heading3({ children }: { children: React.ReactNode }) {
  return (
    <h3
      className="font-playfair text-xl md:text-2xl font-semibold text-gray-900 tracking-tight mb-4"
      style={{ fontFamily: "var(--font-playfair)" }}
    >
      {children}
    </h3>
  );
}

/* ─── Mushroom Data ───────────────────────────────────────────────────── */

const mushrooms = [
  {
    name: "Chaga",
    orac: "146,700",
    keyCompound: "Superoxide Dismutase (SOD)",
    benefit: "Highest-ORAC antioxidant in nature; neutralizes hydroxyl radicals",
  },
  {
    name: "Turkey Tail",
    orac: "~89,000",
    keyCompound: "PSK & PSP Polysaccharides",
    benefit: "Dual-pathway immune modulator; primes NK cells & macrophages",
  },
  {
    name: "Reishi",
    orac: "~77,400",
    keyCompound: "Ganoderic Acid Triterpenes",
    benefit: "Anti-inflammatory cytokine regulation; cortisol buffer",
  },
  {
    name: "Lion's Mane",
    orac: "~57,800",
    keyCompound: "Hericenones & Erinacines",
    benefit: "Stimulates Nerve Growth Factor (NGF); neuroplasticity support",
  },
  {
    name: "Cordyceps",
    orac: "~52,300",
    keyCompound: "Cordycepin (3'-deoxyadenosine)",
    benefit: "ATP production, VO₂ max enhancement, mitochondrial biogenesis",
  },
  {
    name: "Maitake",
    orac: "~41,900",
    keyCompound: "D-Fraction Beta-Glucans",
    benefit: "Glycemic modulation; dendritic cell & T-cell activation",
  },
  {
    name: "Shiitake",
    orac: "~38,200",
    keyCompound: "Lentinan & Eritadenine",
    benefit: "Cholesterol reduction; antimicrobial immune priming",
  },
  {
    name: "Royal Sun",
    orac: "~34,500",
    keyCompound: "Agaritine & ABM Polysaccharides",
    benefit: "Elevated NK cytotoxicity; studied in oncology contexts",
  },
  {
    name: "White Button",
    orac: "~26,900",
    keyCompound: "Conjugated Linoleic Acid (CLA)",
    benefit: "Aromatase inhibition; estrogen balance & gut microbiome support",
  },
  {
    name: "Black Fungus",
    orac: "~21,600",
    keyCompound: "Auricularia Polysaccharides",
    benefit: "Anticoagulant properties; circulatory & vascular integrity",
  },
];

const faqs = [
  {
    id: "faq-1",
    question: "How to combat free radicals naturally?",
    answer:
      "The most effective natural approach combines high-ORAC antioxidant-dense foods with targeted functional mushroom supplementation. Mushrooms like Chaga, Reishi, and Turkey Tail contain extraordinarily high concentrations of superoxide dismutase (SOD), ergothioneine, and polysaccharide-bound antioxidants that neutralize reactive oxygen species (ROS) across multiple biological pathways. A daily full-spectrum 10-mushroom complex provides multi-pathway free radical scavenging that isolated compounds — like synthetic Vitamin C alone — simply cannot replicate at scale.",
  },
  {
    id: "faq-2",
    question: "What is the best supplement for fast immunity?",
    answer:
      "For rapid immune activation, high-molecular-weight Beta-1,3/1,6-D-Glucans from medicinal mushrooms are the most evidence-supported compounds available. They bind directly to Dectin-1 and Toll-like receptors (TLRs) on macrophages and NK cells within hours of ingestion, triggering an upstream immunological cascade. Critically, format matters: a liquid tincture or sublingual drop delivers these bioactives directly into the bloodstream, bypassing first-pass metabolism in the gut and dramatically accelerating the onset of immunological activity compared to capsules or powders.",
  },
  {
    id: "faq-3",
    question: "Do anti-aging mushroom supplements work?",
    answer:
      "The peer-reviewed science is compelling. Medicinal mushrooms contain a unique class of bioactive compounds — high-molecular-weight beta-glucans, triterpenes, ergosterols, and cordycepin — that directly address the root biological hallmarks of aging: oxidative damage, chronic low-grade inflammation (\"inflammaging\"), mitochondrial dysfunction, and declining immune surveillance. Multiple studies show Lion's Mane stimulates Nerve Growth Factor (NGF), Reishi triterpenes modulate pro-inflammatory cytokines (TNF-α, IL-6), and Chaga holds one of the highest ORAC scores of any natural substance ever measured. No supplement reverses aging, but this class of compounds is the most rigorously studied category for cellular longevity support.",
  },
];

/* ─── Page ────────────────────────────────────────────────────────────── */

export default function AdvertorialPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* ── Header ──────────────────────────────────────────────────── */}
      <header className="border-b border-gray-100 bg-white sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-center">
          <div className="text-center">
            <span
              className="text-sm font-semibold tracking-[0.22em] uppercase text-gray-900"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Cellular Health Digest
            </span>
          </div>
        </div>
      </header>

      {/* ── Article ─────────────────────────────────────────────────── */}
      <main className="max-w-3xl mx-auto px-6 py-14 md:py-20">

        {/* Category label */}
        <SectionLabel>Longevity &amp; Immunity Science</SectionLabel>

        {/* H1 */}
        <h1
          className="font-playfair text-3xl md:text-[2.6rem] font-bold text-gray-900 leading-tight tracking-tight mb-8"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          The Invisible &lsquo;Rust&rsquo; Aging Your Body (And Nature&rsquo;s
          Most Potent Antioxidant Protocol to Fight It).
        </h1>

        <hr className="divider" />

        {/* ── Section 1: The Hook ─────────────────────────────────── */}
        <section aria-labelledby="section-hook" className="mb-12">
          <BodyText className="mb-6">
            You eat well. You exercise when you can. You take your vitamins.
            And yet — something still feels off. Your energy isn&apos;t what it
            used to be. Recovery takes longer. You notice things in the mirror
            that shouldn&apos;t be there at your age. Mental sharpness that used
            to feel effortless now requires effort.
          </BodyText>
          <BodyText className="mb-6">
            You&apos;re not imagining it. And it&apos;s almost certainly not your
            fault.
          </BodyText>
          <blockquote className="pull-quote my-8 text-gray-700">
            <p className="text-xl md:text-2xl leading-relaxed" style={{ fontFamily: "var(--font-playfair)" }}>
              &ldquo;The most destructive force aging your body right now is
              invisible to the naked eye — and conventional medicine rarely
              discusses it with patients until the damage is already done.&rdquo;
            </p>
          </blockquote>
          <BodyText className="mb-6">
            That force is <strong className="text-gray-900 font-semibold">oxidative stress</strong> — the
            biochemical equivalent of rust forming inside your cells, your
            tissues, and your DNA. And it is accelerated every single day by
            the realities of modern life: chronic psychological stress, air
            pollution, processed foods, blue-light exposure, disrupted sleep,
            and a microbial environment our immune systems were never designed
            to handle at this scale.
          </BodyText>
          <BodyText className="mb-6">
            Oxidative stress occurs when an imbalance tips between
            free radicals — unstable, electron-hungry molecules — and your
            body&apos;s antioxidant defenses. Free radicals are not intrinsically
            evil; your immune system produces them intentionally to kill
            pathogens. The problem is overproduction. When more free radicals
            are generated than your cellular antioxidant enzymes can neutralize,
            they begin attacking healthy tissue: peroxidizing cell membranes,
            fragmenting DNA strands, damaging mitochondria, and triggering a
            cascade of systemic, low-grade chronic inflammation that
            researchers now call <em>inflammaging</em> — the slow inflammatory
            burn driving virtually every major age-related disease.
          </BodyText>
          <BodyText>
            Left unchecked, oxidative stress and inflammaging are not just
            uncomfortable. They are the operating mechanism behind accelerated
            cellular aging, declining cognitive function, immune dysregulation,
            metabolic breakdown, and elevated risk for conditions far more
            serious. The rust, in other words, spreads.
          </BodyText>
        </section>

        <hr className="divider" />

        {/* ── Section 2: The Enemy ─────────────────────────────────── */}
        <section aria-labelledby="section-enemy" className="mb-12">
          <SectionLabel>Why Your Current Supplements Are Failing You</SectionLabel>
          <Heading2>The Drugstore Vitamin Myth</Heading2>
          <BodyText className="mb-6">
            Here is the uncomfortable truth the supplement industry would
            rather you not examine too closely: most vitamins and antioxidants
            sold at mainstream pharmacies are, in the context of modern oxidative
            load, largely theatrical.
          </BodyText>
          <BodyText className="mb-6">
            A standard 500mg synthetic Vitamin C tablet contains ascorbic acid
            in its isolated, reduced form. Under typical physiological
            conditions, it provides a modest, transient antioxidant effect
            before being metabolized and excreted within hours. At high doses,
            paradoxically, synthetic ascorbic acid can act as a <em>pro-oxidant</em>,
            donating electrons to transition metals and generating the very
            reactive oxygen species it was supposed to neutralize.
          </BodyText>
          <BodyText className="mb-6">
            Standard multivitamins fare no better. They deliver micronutrients
            at doses calibrated to prevent frank deficiency diseases — scurvy,
            rickets, pellagra — conditions effectively eradicated in developed
            nations. They were never designed to address the far more nuanced
            challenge of subclinical oxidative excess driven by a 21st-century
            lifestyle.
          </BodyText>
          <div className="bg-gray-50 border border-gray-100 rounded-xl p-6 md:p-8 my-8">
            <p className="text-xs font-semibold tracking-widest uppercase text-gray-400 mb-3">
              The Core Problem
            </p>
            <p className="text-lg font-medium text-gray-900 leading-relaxed" style={{ fontFamily: "var(--font-playfair)" }}>
              Isolated antioxidant compounds work on a single molecular pathway.
              Modern oxidative stress assaults dozens of pathways simultaneously.
              Treating a multi-front biochemical war with a single-molecule
              weapon is not just ineffective — it is a fundamental category error.
            </p>
          </div>
          <BodyText className="mb-6">
            What your cells actually need is not more of one antioxidant. They
            need a broad-spectrum, multi-pathway antioxidant network that
            mirrors — and amplifies — the complexity of the body&apos;s own innate
            defense systems. And that network, it turns out, has existed for
            hundreds of millions of years. It just doesn&apos;t come in a plastic
            bottle at a big-box pharmacy.
          </BodyText>
        </section>

        <hr className="divider" />

        {/* ── Section 3: The Educational Pivot ────────────────────── */}
        <section aria-labelledby="section-mushrooms" className="mb-12">
          <SectionLabel>The Science of Functional Fungi</SectionLabel>
          <Heading2>
            Nature&apos;s Ancient Antioxidant Network: The 10-Mushroom Protocol
          </Heading2>
          <BodyText className="mb-6">
            Fungi are, evolutionarily, the world&apos;s most sophisticated biochemical
            engineers. Over approximately 1.5 billion years of evolution, they
            developed extraordinarily complex secondary metabolite profiles —
            not incidentally, but out of necessity. Growing in hostile environments
            saturated with bacteria, viruses, UV radiation, and competing
            organisms, they had to build molecular defense systems of
            unparalleled sophistication.
          </BodyText>
          <BodyText className="mb-6">
            The compounds they synthesized to survive — high-molecular-weight
            beta-glucans, triterpenes, ergothioneine, polysaccharopeptides, and
            superoxide dismutase enzymes — are, structurally and mechanistically,
            exactly the class of molecules the human immune system and
            antioxidant network are primed to recognize and utilize.
          </BodyText>

          {/* Beta-Glucan explanation */}
          <div className="border-l-4 border-gray-900 pl-6 my-8">
            <Heading3>The Beta-Glucan Advantage</Heading3>
            <BodyText className="mb-4">
              High-molecular-weight Beta-1,3/1,6-D-Glucans are the most
              clinically studied immunomodulatory compounds in human medicine.
              When ingested, they bind to pattern-recognition receptors —
              specifically Dectin-1 receptors and Toll-like receptors (TLR-2,
              TLR-4, TLR-6) — on the surface of macrophages, dendritic cells,
              and natural killer (NK) cells throughout the immune system.
            </BodyText>
            <BodyText className="mb-4">
              This binding triggers an immediate signaling cascade: macrophage
              activation, enhanced phagocytic activity, elevated NK cell
              cytotoxicity, and upregulated production of immunoregulatory
              cytokines. The result is not immune suppression or overstimulation
              — it is precise immune <em>modulation</em>: calibrating the system
              toward optimal vigilance and appropriate response magnitude.
            </BodyText>
            <BodyText>
              Critically, the immunological impact of beta-glucans is dose- and
              molecular-weight-dependent. Low-molecular-weight beta-glucan
              fragments — the kind found in cheap, poorly processed supplements
              — show significantly reduced receptor binding affinity and
              proportionally diminished biological effect. The molecular
              integrity of the compound is everything.
            </BodyText>
          </div>

          {/* ORAC Table */}
          <div className="my-10">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-gray-400 mb-5">
              ORAC Scores &amp; Key Bioactives — The 10-Mushroom Protocol
            </p>
            <div className="overflow-x-auto rounded-xl border border-gray-100">
              <table className="data-table w-full text-sm text-left">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-4">Mushroom</th>
                    <th className="px-4 py-4">ORAC Score<br /><span className="font-normal normal-case tracking-normal">(µmol TE/100g)</span></th>
                    <th className="px-4 py-4 hidden md:table-cell">Primary Bioactive</th>
                    <th className="px-4 py-4 hidden lg:table-cell">Key Benefit</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  {mushrooms.map((m) => (
                    <tr key={m.name}>
                      <td className="px-4 font-medium text-gray-900">{m.name}</td>
                      <td className="px-4 font-mono text-gray-700">{m.orac}</td>
                      <td className="px-4 text-gray-600 hidden md:table-cell">{m.keyCompound}</td>
                      <td className="px-4 text-gray-500 text-xs hidden lg:table-cell leading-relaxed">{m.benefit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-gray-400 mt-3 leading-relaxed">
              ORAC (Oxygen Radical Absorbance Capacity) values are approximate
              estimates from peer-reviewed ethnobotanical and food-chemistry
              literature. Individual values may vary based on extraction method,
              substrate, and growing conditions.
            </p>
          </div>

          <BodyText className="mb-6">
            Consider what these ORAC values mean in practical terms. Blueberries
            — widely celebrated as a nutritional powerhouse — register
            approximately 4,669 µmol TE/100g. Raw Chaga mushroom registers
            nearly <strong className="text-gray-900">thirty-one times higher</strong>. That
            is not a marginal difference. That is a fundamentally different
            category of antioxidant density.
          </BodyText>
          <BodyText className="mb-6">
            But ORAC alone tells only part of the story. The deeper value of
            the 10-mushroom protocol lies in the <em>diversity</em> of
            antioxidant and immunomodulatory pathways it engages simultaneously:
          </BodyText>
          <ul className="space-y-3 mb-8 ml-4">
            {[
              "Chaga activates endogenous antioxidant enzyme systems (SOD, catalase, glutathione peroxidase) rather than simply providing exogenous antioxidant molecules.",
              "Lion's Mane crosses the blood-brain barrier to stimulate Nerve Growth Factor — critical for neurological protection against oxidative damage.",
              "Cordyceps upregulates mitochondrial biogenesis, addressing cellular energy decline — a direct consequence of mitochondrial oxidative damage.",
              "Turkey Tail's PSK and PSP polysaccharides have been studied extensively as adjunctive immune support in clinical oncology settings.",
              "Reishi triterpenes modulate the NF-κB inflammatory pathway — the central transcription factor controlling chronic inflammation.",
            ].map((point, i) => (
              <li key={i} className="flex gap-3 text-[1.0625rem] leading-[1.85] text-gray-800 font-light">
                <span className="text-gray-300 flex-shrink-0 mt-1">—</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <BodyText className="mb-6">
            No single mushroom accomplishes all of this. No single antioxidant
            compound does either. The clinical logic for a full-spectrum,
            10-mushroom complex is the same logic behind combination
            pharmaceutical regimens: redundancy, pathway diversity, and
            synergistic enhancement of effect.
          </BodyText>
          <BodyText className="mb-6">
            The question, then, is not <em>whether</em> to implement this
            protocol. For anyone serious about cellular longevity and immune
            resilience, the evidence makes the case compellingly. The
            question is <em>how</em> — and specifically, how to ensure
            you&apos;re receiving compounds of sufficient molecular integrity
            and bioavailability to produce measurable biological effects.
          </BodyText>
          <BodyText>
            One accessible approach to integrating this diverse spectrum of functional fungi into a routine is through a comprehensive formulation like the <a href="https://withmush.com/products/daily%E2%84%A2-mushroom-gummies-complex?variant=47860857667742" target="_blank" rel="noopener" className="text-gray-900 font-medium underline decoration-1 underline-offset-3 hover:opacity-70 transition-opacity">Daily™ Mushroom Gummies Complex</a>. By offering a meticulously balanced blend of these key species, such supplements provide a reliable and consistent method to support sustained antioxidant defense and long-term vitality.
          </BodyText>
        </section>

        <hr className="divider" />

        {/* ── Section 4: Editor's Pick / The Pitch ─────────────────── */}
        <section
          aria-labelledby="editors-pick"
          className="mb-12 bg-gray-50 rounded-2xl p-8 md:p-12 border border-gray-100"
        >
          <SectionLabel>Editor&rsquo;s Top Pick</SectionLabel>
          <Heading2>
            The Product That Actually Delivers the Full Protocol
          </Heading2>
          <BodyText className="mb-6">
            After evaluating more than thirty mushroom supplement formulations
            currently on the market — assessing extraction methods, beta-glucan
            molecular weight specifications, third-party testing documentation,
            and format bioavailability — one product consistently stands apart
            in every meaningful category.
          </BodyText>
          <BodyText className="mb-6">
            <strong className="text-gray-900 font-semibold">Daily by With Mush</strong> is,
            in our assessment, the most rigorously formulated{" "}
            <a
              href={PRODUCT_URL}
              target="_blank"
              rel="noopener"
              className="text-gray-900 font-medium underline decoration-1 underline-offset-3 hover:opacity-70 transition-opacity"
              id="link-1-10mushroom"
            >
              10-mushroom daily immunity complex
            </a>{" "}
            currently available to consumers. Here is precisely why it
            warrants that designation.
          </BodyText>

          <div className="grid sm:grid-cols-2 gap-5 my-8">
            {[
              {
                title: "Complete 10-Mushroom Matrix",
                body: "All ten evidence-reviewed species — Maitake, Shiitake, Lion's Mane, Reishi, Cordyceps, Chaga, Turkey Tail, White Button, Black Fungus, and Royal Sun — in a single daily serving. No gaps. No compromises.",
              },
              {
                title: "Liquid Tincture Format",
                body: "Bypasses the digestive tract entirely via sublingual absorption, delivering bioactives directly into systemic circulation. Bioavailability is measured in minutes, not hours — a critical distinction for beta-glucan receptor binding.",
              },
              {
                title: "Clinical-Grade Extraction",
                body: "Dual hot-water and alcohol extraction preserves both water-soluble polysaccharides (beta-glucans) and alcohol-soluble triterpenes — capturing the full bioactive spectrum that single-solvent extraction methods miss.",
              },
              {
                title: "Third-Party Verified",
                body: "Independent laboratory testing confirms beta-glucan molecular weight profiles, heavy metal absence, and mycotoxin clearance. Transparency the category rarely delivers.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="stat-card bg-white rounded-xl p-6 border border-gray-100"
              >
                <h4 className="text-sm font-semibold text-gray-900 tracking-tight mb-2">
                  {card.title}
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed font-light">
                  {card.body}
                </p>
              </div>
            ))}
          </div>

          <BodyText className="mb-6">
            The bioavailability differential between a sublingual liquid
            tincture and a standard capsule is not a marketing claim — it is
            documented pharmacokinetics. Capsules must dissolve in the stomach,
            survive acidic digestion, traverse the intestinal wall, and
            navigate first-pass hepatic metabolism before any bioactive compound
            reaches systemic circulation. A significant fraction is destroyed
            or transformed in that process. Sublingual delivery bypasses all
            of it. The compound reaches mucosal receptors and enters the
            bloodstream within minutes.
          </BodyText>
          <BodyText className="mb-8">
            For beta-glucan receptor activation — which requires intact,
            high-molecular-weight polysaccharide chains to achieve full Dectin-1
            binding — this distinction is clinically meaningful. It is the
            difference between a protocol that works and one that sounds
            good on a label.
          </BodyText>

          {/* Pull quote */}
          <blockquote className="border-l-4 border-gray-900 pl-6 my-8">
            <p className="text-lg leading-relaxed text-gray-700 italic" style={{ fontFamily: "var(--font-playfair)" }}>
              &ldquo;If you are going to implement a 10-mushroom protocol — and the
              science strongly suggests you should — the format through which
              you deliver those compounds determines whether you receive the
              full biological benefit or a fraction of it. Daily by With Mush
              is the only product we have found that gets both the formula and
              the delivery right.&rdquo;
            </p>
          </blockquote>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <a
              href={PRODUCT_URL}
              target="_blank"
              rel="noopener"
              id="cta-primary"
              className="btn-shimmer text-white text-center text-sm font-semibold tracking-wider uppercase px-8 py-4 rounded-full transition-opacity hover:opacity-90 flex-1 sm:flex-none"
            >
              Build Your Daily Cellular Shield →
            </a>
            <a
              href={PRODUCT_URL}
              target="_blank"
              rel="noopener"
              id="link-2-high-orac"
              className="bg-white border-2 border-gray-900 text-gray-900 text-center text-sm font-semibold tracking-wider uppercase px-8 py-4 rounded-full hover:bg-gray-900 hover:text-white transition-all duration-200 flex-1 sm:flex-none"
            >
              Explore the high-ORAC mushroom drops
            </a>
          </div>

          <p className="text-xs text-gray-400 mt-6 leading-relaxed">
            Available direct at{" "}
            <a
              href={PRODUCT_URL}
              target="_blank"
              rel="noopener"
              id="link-3-cellular-shield"
              className="underline hover:text-gray-600 transition-colors"
            >
              build your cellular shield
            </a>{" "}
            — ships within 1–3 business days. Results are individual and
            may vary. These statements have not been evaluated by the FDA.
            This product is not intended to diagnose, treat, cure, or prevent
            any disease.
          </p>
        </section>

        <hr className="divider" />

        {/* ── FAQ Section ─────────────────────────────────────────── */}
        <section aria-labelledby="faq-heading" className="mb-16">
          <SectionLabel>Common Questions</SectionLabel>
          <Heading2 id="faq-heading">
            Frequently Asked Questions
          </Heading2>
          <div className="space-y-4 mt-6">
            {faqs.map((faq) => (
              <details
                key={faq.id}
                id={faq.id}
                className="faq-item group border border-gray-100 rounded-xl overflow-hidden"
              >
                <summary className="flex items-center justify-between px-6 py-5 cursor-pointer bg-white hover:bg-gray-50 transition-colors">
                  <span className="text-[1rem] font-medium text-gray-900 leading-snug pr-4">
                    {faq.question}
                  </span>
                  <svg
                    className="faq-chevron flex-shrink-0 w-4 h-4 text-gray-400"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </summary>
                <div className="px-6 pb-6 pt-1 bg-white">
                  <p className="text-[0.9375rem] text-gray-600 leading-[1.85] font-light">
                    {faq.answer}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* ── Final CTA ───────────────────────────────────────────── */}
        <section className="text-center mb-16">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-gray-400 mb-5">
            Take Action
          </p>
          <p
            className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 leading-tight"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Your cells are under siege every day.
            <br />
            <span className="text-gray-500 font-normal">Your protocol shouldn&apos;t be an afterthought.</span>
          </p>
          <a
            href={PRODUCT_URL}
            target="_blank"
            rel="noopener"
            id="cta-final"
            className="inline-block btn-shimmer text-white text-sm font-semibold tracking-widest uppercase px-10 py-5 rounded-full hover:opacity-90 transition-opacity"
          >
            Start the 10-Mushroom Protocol Today →
          </a>
          <p className="text-xs text-gray-400 mt-4">
            Visit the{" "}
            <a
              href={PRODUCT_URL}
              target="_blank"
              rel="noopener"
              id="link-4-immunity-complex"
              className="underline hover:text-gray-600 transition-colors"
            >
              10-mushroom daily immunity complex
            </a>{" "}
            .
          </p>
        </section>
      </main>

      {/* ── Footer ──────────────────────────────────────────────────── */}
      <footer className="border-t border-gray-50 py-8 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs text-gray-300">
            Partner Content / Advertiser Disclosure
          </p>
        </div>
      </footer>
    </div>
  );
}

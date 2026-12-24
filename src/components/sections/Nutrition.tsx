import { ingredients, nutrition, products, type Product } from "@/data/products";

/** The unit gets a fixed width, so the numbers line up under each other whether they are in g, mg or kcal */
function Amount({ value }: { value: string }) {
  const [number, unit] = value.split(" ");
  return (
    <span className="whitespace-nowrap">
      {number} <span className="inline-block w-[2em] text-left text-ink-soft">{unit}</span>
    </span>
  );
}

/** `only` limits the flavouring note to one bar, for the flavour pages */
export default function Nutrition({ only }: { only?: Product["id"] }) {
  const flavoured = products.filter((p) => p.flavouring && (!only || p.id === only));

  return (
    <section id="nutrition" className="section on-dark relative mb-[var(--drip)] bg-choc !pt-[calc(var(--gap)/2+var(--wave))] text-milk">
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="absolute inset-x-0 -top-px h-[var(--wave)] w-full" aria-hidden>
        <path fill="var(--sky-pale)" d="M0 0V44C120 86 250 86 370 50S610 6 740 42 980 90 1100 60 1330 12 1440 52V0Z" />
      </svg>

      {/* Melted chocolate dripping onto whatever comes next */}
      <svg viewBox="0 0 1440 150" preserveAspectRatio="none" className="absolute inset-x-0 top-[calc(100%-1px)] h-[var(--drip)] w-full" data-reveal="melt" aria-hidden>
        <path
          fill="var(--choc)"
          d="M0 0H1440V52C1400 52 1396 104 1356 104S1310 40 1262 40 1212 128 1166 128 1120 58 1070 58 1018 88 978 88 930 34 876 34 826 142 776 142 728 62 682 62 634 98 590 98 544 38 494 38 446 118 400 118 354 54 306 54 258 92 214 92 168 30 120 30 74 110 36 110 0 70 0 70Z"
        />
      </svg>

      <div className="relative mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-[1fr_1.35fr]">
        <div>
          <h2 className="title lg:-mt-[.18em]" data-reveal>The whole label, nothing hidden</h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed">
            All three flavours share the same recipe and the same numbers. Only the flavouring changes.
          </p>

          {/* Side by side on tablets, stacked beside the table on larger screens */}
          <div className="mt-10 grid gap-10 md:max-lg:grid-cols-2">
            <div>
              <h3 className="text-2xl font-bold text-sun">Ingredients</h3>
              <p className="mt-3 max-w-md text-lg leading-relaxed">{ingredients}.</p>
              <ul className="mt-3 max-w-md text-lg leading-relaxed">
                {flavoured.map((p) => (
                  <li key={p.id}>{p.name} bar also contains: {p.flavouring}.</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-sun">Storage</h3>
              <p className="mt-3 max-w-md text-lg leading-relaxed">Keep cool, dry and out of direct sunlight. The fridge is even better.</p>
            </div>
          </div>
        </div>

        <div className="clay p-4 text-ink sm:p-8" data-reveal>
          <table className="w-full border-separate border-spacing-x-0 border-spacing-y-1 text-left text-[.8125rem] tabular-nums sm:text-lg lg:text-base xl:text-lg">
            <caption className="px-2 pb-3 text-left font-display text-2xl font-bold sm:px-4 sm:pb-4 sm:text-3xl">Nutrition facts</caption>
            <thead>
              <tr className="align-bottom text-[.8125rem] text-ink-soft sm:text-base">
                <th scope="col" className="pb-1.5 pl-2 font-bold sm:pl-4">Nutrient</th>
                <th scope="col" className="pb-1.5 text-right font-bold sm:pr-1">Per 15g<span className="max-sm:hidden"> serving</span></th>
                <th scope="col" className="pb-1.5 text-right font-bold sm:pr-1">Per 100g</th>
                <th scope="col" className="pb-1.5 pr-2 text-right font-bold sm:pr-4">% RDA</th>
              </tr>
            </thead>
            <tbody>
              {nutrition.map((r) => (
                <tr key={r.nutrient} className={r.nutrient.includes("sugar") ? "bg-sun" : "bg-sky-pale"}>
                  <th scope="row" className="rounded-l-xl py-2 pl-2 font-bold sm:pl-4">{r.nutrient}</th>
                  <td className="py-2 text-right"><Amount value={r.perServing} /></td>
                  <td className="py-2 text-right"><Amount value={r.per100g} /></td>
                  <td className="rounded-r-xl py-2 pr-2 text-right sm:pr-4">{r.rda}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

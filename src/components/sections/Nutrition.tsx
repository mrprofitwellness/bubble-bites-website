import { ingredients, nutrition, packDetails, products, type Product } from "@/data/products";

/** The unit gets a fixed width, so the numbers line up under each other whether they are in g, mg or kcal */
function Amount({ value }: { value: string }) {
  const [number, unit] = value.split(" ");
  return (
    <span className="whitespace-nowrap">
      {number} <span className="inline-block w-[2em] max-[350px]:w-[1.8em] text-left text-ink-soft">{unit}</span>
    </span>
  );
}

/** `only` limits the flavouring note to one bar, for the flavour pages */
export default function Nutrition({ only }: { only?: Product["id"] }) {
  const flavoured = products.filter((p) => p.flavouring && (!only || p.id === only));

  return (
    <section id="nutrition" className="band crimp on-dark text-milk [--c:var(--choc)]">
      <div className="relative mx-auto grid max-w-7xl items-start grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[1fr_1.35fr]">
        <div>
          <h2 className="title lg:-mt-[.18em]" data-reveal>What it&apos;s made of, in numbers</h2>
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
              <p className="mt-5 max-w-md rounded-lg border-2 border-sun p-4 text-lg font-bold leading-snug">Contains maltitol, a sweetener. Polyols may have laxative effect.</p>
              <p className="mt-5 max-w-md text-lg leading-relaxed">Allergies: the pack has no allergen statement yet, so please ask us before you buy.</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-sun">Storage</h3>
              <p className="mt-3 max-w-md text-lg leading-relaxed">Keep cool, dry and out of direct sunlight. The fridge is even better.</p>
            </div>
          </div>
        </div>

        <div className="slab p-4 text-ink max-[350px]:px-1.5 sm:p-8" data-reveal>
          <table className="w-full border-separate border-spacing-x-0 border-spacing-y-1 text-left text-[clamp(.75rem,3.6vw,.875rem)] tabular-nums sm:text-lg lg:text-base xl:text-lg">
            <caption className="px-2 pb-3 text-left font-display text-3xl sm:px-4 sm:pb-4 sm:text-4xl">Nutrition facts</caption>
            <thead>
              <tr className="align-bottom text-[clamp(.75rem,3.6vw,.875rem)] text-ink-soft sm:text-base">
                <th scope="col" className="pb-1.5 pl-2 font-bold sm:pl-4">Nutrient</th>
                <th scope="col" className="pb-1.5 text-right font-bold sm:pr-1">Per 15g<span className="max-sm:hidden"> serving</span></th>
                <th scope="col" className="pb-1.5 text-right font-bold sm:pr-1">Per 100g</th>
                <th scope="col" className="pb-1.5 pr-2 text-right font-bold sm:pr-4">% RDA</th>
              </tr>
            </thead>
            <tbody>
              {nutrition.map((r) => (
                <tr key={r.nutrient} className={r.nutrient.includes("sugar") ? "bg-sun" : "bg-ink/[.05]"}>
                  <th scope="row" className="rounded-l-lg py-2 pl-2 font-bold sm:pl-4">{r.nutrient}</th>
                  <td className="py-2 text-right"><Amount value={r.perServing} /></td>
                  <td className="py-2 text-right"><Amount value={r.per100g} /></td>
                  <td className="rounded-r-lg py-2 pr-2 text-right sm:pr-4">{r.rda}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 px-2 text-base leading-relaxed text-ink-soft sm:px-4">
            The label uses a 15g serving and one bar is 13g. % RDA is for an average adult who needs 2,000 kcal a day, not for a child. With 0.57g of protein a serving, this is a chocolate treat and not a source of protein.
          </p>
        </div>

        <dl className="grid gap-x-10 gap-y-6 border-t border-milk/20 pt-8 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-[1.5fr_1.5fr_.6fr_.8fr]">
          {packDetails.map((d) => (
            <div key={d.label}>
              <dt className="font-bold text-sun">{d.label}</dt>
              <dd className="mt-1 leading-relaxed">{d.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

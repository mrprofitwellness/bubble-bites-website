import { ingredients, nutrition, products, type Product } from "@/data/products";

/** `only` limits the flavouring note to one bar, for the flavour pages */
export default function Nutrition({ only }: { only?: Product["id"] }) {
  const flavoured = products.filter((p) => p.flavouring && (!only || p.id === only));

  return (
    <section id="nutrition" className="on-dark relative bg-choc px-5 pb-16 pt-28 text-milk sm:pb-20 sm:pt-40">
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="absolute inset-x-0 -top-px h-12 w-full sm:h-20" aria-hidden>
        <path fill="var(--sky-pale)" d="M0 0V44C120 86 250 86 370 50S610 6 740 42 980 90 1100 60 1330 12 1440 52V0Z" />
      </svg>

      {/* Melted chocolate dripping onto whatever comes next */}
      <svg viewBox="0 0 1440 150" preserveAspectRatio="none" className="absolute inset-x-0 top-[calc(100%-1px)] h-16 w-full sm:h-32" aria-hidden>
        <path
          fill="var(--choc)"
          d="M0 0H1440V52C1400 52 1396 104 1356 104S1310 40 1262 40 1212 128 1166 128 1120 58 1070 58 1018 88 978 88 930 34 876 34 826 142 776 142 728 62 682 62 634 98 590 98 544 38 494 38 446 118 400 118 354 54 306 54 258 92 214 92 168 30 120 30 74 110 36 110 0 70 0 70Z"
        />
      </svg>

      <div className="relative mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-[1fr_1.35fr]">
        <div>
          <h2 className="text-4xl font-bold leading-[1.05] sm:text-6xl">The whole label, nothing hidden</h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed">
            All three flavours share the same recipe and the same numbers. Only the flavouring changes.
          </p>

          <h3 className="mt-10 text-2xl font-bold text-sun">Ingredients</h3>
          <p className="mt-3 max-w-md text-lg leading-relaxed">{ingredients}.</p>
          <ul className="mt-4 max-w-md space-y-1 text-lg">
            {flavoured.map((p) => (
              <li key={p.id}>{p.name} bar also contains: {p.flavouring}.</li>
            ))}
          </ul>

          <h3 className="mt-10 text-2xl font-bold text-sun">Storage</h3>
          <p className="mt-3 max-w-md text-lg leading-relaxed">Keep cool, dry and out of direct sunlight. The fridge is even better.</p>
        </div>

        <div className="clay p-4 text-ink sm:p-7">
          <table className="w-full text-left text-[.95rem] tabular-nums sm:text-lg">
            <caption className="px-3 pb-4 text-left font-display text-2xl font-bold">Nutrition facts</caption>
            <thead>
              <tr className="align-bottom text-sm text-ink-soft sm:text-base">
                <th scope="col" className="px-3 pb-2 font-bold">Nutrient</th>
                <th scope="col" className="px-2 pb-2 text-right font-bold">Per 15g serving</th>
                <th scope="col" className="hidden px-2 pb-2 text-right font-bold sm:table-cell">Per 100g</th>
                <th scope="col" className="px-3 pb-2 text-right font-bold">% RDA</th>
              </tr>
            </thead>
            <tbody>
              {nutrition.map((r) => (
                <tr key={r.nutrient} className={r.nutrient.includes("sugar") ? "bg-sun" : "odd:bg-sky-pale"}>
                  <th scope="row" className="rounded-l-2xl px-3 py-2.5 font-bold">{r.nutrient}</th>
                  <td className="px-2 py-2.5 text-right">{r.perServing}</td>
                  <td className="hidden px-2 py-2.5 text-right sm:table-cell">{r.per100g}</td>
                  <td className="rounded-r-2xl px-3 py-2.5 text-right">{r.rda}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

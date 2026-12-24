import Image from "next/image";

// inset: empty space left of the drawing, in % of its width, so it can line up with the text below
const day = [
  { time: "7:40", title: "Lunchbox", text: "Tucked in next to the paratha. First thing eaten at break.", image: "lunchbox", inset: 11.0, clay: "var(--sun)" },
  { time: "3:15", title: "Home from school", text: "Shoes off, bag down, snack first. Then you hear about the day.", image: "bag", inset: 19.5, clay: "var(--sky)" },
  { time: "5:30", title: "Drinks break", text: "Small enough for a cricket kit, quick enough between overs.", image: "ball", inset: 12.0, clay: "var(--leaf)" },
  { time: "7:00", title: "Homework done", text: "One bar for the last sum. A fair trade.", image: "book", inset: 18.3, clay: "#F9A851" },
];

export default function SnackDay() {
  return (
    <section className="section">
      <div className="mx-auto max-w-6xl">
        <h2 className="title max-w-3xl" data-reveal>A day in the life of a very small bar</h2>
        <ol data-reveal-each className="under-title grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {day.map((d) => (
            <li key={d.time} className="clay card lively max-sm:grid max-sm:grid-cols-[6rem_1fr] max-sm:gap-x-5" style={{ "--c": d.clay } as React.CSSProperties}>
              <p className="font-display text-4xl font-bold tabular-nums max-sm:col-start-2 sm:text-5xl">{d.time}</p>
              <Image src={`/images/clay/${d.image}.webp`} alt="" width={400} height={400} sizes="144px" className="toy my-4 size-36 sm:ml-[calc(var(--inset)*-9rem/100)] max-sm:col-start-1 max-sm:row-span-3 max-sm:row-start-1 max-sm:my-0 max-sm:size-24 max-sm:self-center" style={{ "--inset": d.inset } as React.CSSProperties} />
              <h3 className="text-2xl font-bold max-sm:col-start-2">{d.title}</h3>
              <p className="mt-2 text-lg leading-relaxed max-sm:col-start-2">{d.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

import Image from "next/image";

const day = [
  { time: "7:40", title: "Lunchbox", text: "Tucked in next to the paratha. First thing eaten at break.", image: "lunchbox", clay: "var(--sun)" },
  { time: "3:15", title: "Home from school", text: "Shoes off, bag down, snack first. Then you hear about the day.", image: "bag", clay: "var(--sky)" },
  { time: "5:30", title: "Drinks break", text: "Small enough for a cricket kit, quick enough between overs.", image: "ball", clay: "var(--leaf)" },
  { time: "7:00", title: "Homework done", text: "One bar for the last sum. A fair trade.", image: "book", clay: "#F9A851" },
];

export default function SnackDay() {
  return (
    <section className="overflow-hidden px-5 pb-28 sm:pb-40">
      <div className="mx-auto max-w-6xl">
        <h2 className="max-w-3xl text-4xl font-bold leading-[1.05] sm:text-6xl">A day in the life of a very small bar</h2>
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {day.map((d, i) => (
            <li key={d.time} className={`clay p-7 ${i % 2 ? "lg:translate-y-10" : ""}`} style={{ "--c": d.clay } as React.CSSProperties}>
              <p className="font-display text-5xl font-bold tabular-nums">{d.time}</p>
              <Image src={`/images/clay/${d.image}.webp`} alt="" width={400} height={400} sizes="144px" className="my-5 size-36" />
              <h3 className="text-2xl font-bold">{d.title}</h3>
              <p className="mt-2 text-lg leading-relaxed">{d.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

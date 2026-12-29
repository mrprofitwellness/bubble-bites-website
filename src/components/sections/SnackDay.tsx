import Image from "next/image";

const day = [
  { time: "7:40", title: "Lunchbox", text: "Tucked in next to the paratha. First thing eaten at break.", image: "lunchbox" },
  { time: "3:15", title: "Home from school", text: "Shoes off, bag down, snack first. Then you hear about the day.", image: "bag" },
  { time: "5:30", title: "Drinks break", text: "Small enough for a cricket kit, quick enough between overs.", image: "ball" },
  { time: "7:00", title: "Homework done", text: "Books away, feet up, something nice before dinner.", image: "book" },
];

export default function SnackDay() {
  return (
    <section className="band !pt-0 [--c:var(--sky-pale)]">
      {/* The brown section above melts onto this one */}
      <div className="mx-[calc(-1*var(--side))] mb-12 flex justify-center overflow-hidden sm:mb-16">
        <div className="relative w-[150vw] shrink-0 sm:w-full sm:max-w-[77rem]">
          <span className="absolute left-[20%] right-[15%] top-0 h-[10%] bg-choc" aria-hidden />
          <Image src="/images/real/melt.webp" alt="Two chocolate pieces with smiling faces in a pool of melted chocolate" width={1800} height={385} sizes="(min-width: 1280px) 1232px, 150vw" className="relative h-auto w-full max-w-none" />
          {/* Darkens only the chocolate itself, where it leaves the section above */}
          <span className="absolute inset-0 bg-gradient-to-b from-choc to-transparent to-25% [mask-image:url(/images/real/melt.webp)] [mask-size:100%_100%]" aria-hidden />
        </div>
      </div>
      <div className="mx-auto max-w-7xl">
        <h2 className="title max-w-3xl" data-reveal>A day in the life of a very small bar</h2>
        <p className="mt-4 max-w-xl text-lg leading-relaxed sm:text-xl">Four good moments. Pick one, because one bar is plenty.</p>
        <ol data-reveal-each className="under-title grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {day.map((d) => (
            <li key={d.time} className="lively max-sm:grid max-sm:grid-cols-[8.5rem_1fr] max-sm:items-center max-sm:gap-x-5">
              <Image src={`/images/real/${d.image}.webp`} alt="" width={640} height={640} sizes="(min-width: 640px) 240px, 136px" className="toy food h-auto w-full max-w-60" />
              <div className="sm:mt-5">
                <p className="font-display text-5xl leading-none sm:text-6xl">{d.time}</p>
                <h3 className="mt-3 text-2xl leading-tight sm:text-3xl">{d.title}</h3>
                <p className="mt-1.5 text-lg leading-relaxed">{d.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

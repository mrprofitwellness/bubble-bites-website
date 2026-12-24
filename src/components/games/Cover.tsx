import Image from "next/image";

type Props = { image: string; title: string; text: string; button: string; onStart: () => void };

/** Sits over the play area before a game starts and after it ends */
export default function Cover({ image, title, text, button, onStart }: Props) {
  return (
    <div className="absolute inset-0 z-20 grid place-content-center justify-items-center gap-2 rounded-[1.75rem] bg-milk/90 p-4 sm:gap-3 text-center">
      <Image src={image} alt="" width={900} height={1042} sizes="128px" className="h-20 w-auto sm:h-32" />
      <div role="status">
        <h3 className="text-3xl font-bold sm:text-4xl">{title}</h3>
        <p className="mx-auto mt-1 max-w-sm text-base leading-relaxed sm:mt-2 sm:text-lg">{text}</p>
      </div>
      <button type="button" onClick={onStart} className="clay clay-sm clay-press clay-btn mt-2 [--c:var(--sun)]">{button}</button>
    </div>
  );
}

export function Scores({ items }: { items: [string, string | number][] }) {
  return (
    <dl className="mb-3 flex justify-center gap-2 sm:mb-4 sm:gap-3">
      {items.map(([label, value]) => (
        <div key={label} className="flex items-baseline gap-1.5 rounded-full bg-milk px-3 py-1 font-display sm:gap-2 sm:px-5 sm:py-2">
          <dt className="font-medium">{label}</dt>
          <dd className="text-xl font-bold tabular-nums sm:text-2xl">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-sky-soft px-5 py-12 text-center">
      <Image src="/images/clay/mascot-point.webp" alt="" width={900} height={1042} sizes="224px" className="h-auto w-56" priority />
      <h1 className="mt-6 text-4xl font-bold sm:text-6xl">Somebody ate this page</h1>
      <p className="mt-3 max-w-md text-xl">It wasn&apos;t us. The link may be old or mistyped.</p>
      <Link href="/" className="clay clay-sm clay-press clay-btn mt-8 [--c:var(--sun)]">Back to the chocolate</Link>
    </main>
  );
}

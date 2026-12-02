import { siteConfig } from "@/config/site";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 py-16">
      <div className="mx-auto max-w-3xl text-center">
        <span className="font-body text-xs font-semibold uppercase tracking-[0.35em] text-muted">
          {siteConfig.name}
        </span>

        <h1 className="mt-8 font-heading text-6xl font-medium text-foreground md:text-8xl">
          Tu belleza,
          <br />
          <span className="italic">tu esencia.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-md font-body text-base leading-relaxed text-muted">
          {siteConfig.description}
        </p>

        <button
          type="button"
          className="mt-10 bg-primary px-8 py-4 font-body text-xs font-semibold uppercase tracking-widest text-primary-foreground transition-colors hover:bg-[#493c35]"
        >
          Reservar cita
        </button>

        <p className="mt-4 text-xs text-muted">
          Demostración comercial
        </p>

        <div className="mt-16 flex justify-center gap-3">
          <div className="size-10 rounded-full border border-espresso/10 bg-ivory" />
          <div className="size-10 rounded-full bg-blush" />
          <div className="size-10 rounded-full bg-rose" />
          <div className="size-10 rounded-full bg-taupe" />
          <div className="size-10 rounded-full bg-espresso" />
        </div>
      </div>
    </main>
  );
}

import { TribeButton } from "@/tribe/components/TribeButton";

export default function NotFound() {
  return (
    <main className="relative z-10 w-full">
      <section className="container mx-auto flex min-h-screen items-end px-5 lg:items-center lg:px-10">
        <div className="flex w-full flex-col gap-6 pb-[12vh] lg:max-w-[46%] lg:pb-0">
          <p className="font-caption text-xs uppercase tracking-wider">Error 404 - Not Found</p>
          <h1 className="text-balance font-serif text-4xl font-light leading-[1.2] text-foreground-primary lg:text-6xl">
            This page lost its momentum.
          </h1>
          <p className="max-w-md font-sans text-lg font-light leading-relaxed text-foreground-primary/70">
            The page you&apos;re looking for doesn&apos;t exist or has moved. Give the cradle a swing — then head back home.
          </p>
          <div className="pt-2">
            <TribeButton href="/">Back to home</TribeButton>
          </div>
        </div>
      </section>
    </main>
  );
}

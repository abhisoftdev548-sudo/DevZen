import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="container-x flex min-h-[80svh] flex-col items-start justify-center pt-24">
      <p className="eyebrow mb-6">Error 404</p>
      <h1 className="display text-[clamp(3rem,10vw,9rem)]">
        Nothing <span className="text-violet">here.</span>
      </h1>
      <p className="mt-6 max-w-md text-lg text-white/60">That page doesn&apos;t exist — or it hasn&apos;t been built yet.</p>
      <div className="mt-10">
        <Button href="/" arrow="right">Back home</Button>
      </div>
    </div>
  );
}

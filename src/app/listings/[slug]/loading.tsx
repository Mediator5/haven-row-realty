export default function Loading() {
  return (
    <section className="pt-28 md:pt-32" aria-busy="true" aria-label="Loading home details">
      <div className="container-x">
        <div className="mb-5 h-4 w-64 animate-pulse rounded-full bg-mist" />
        <div className="h-[60vh] min-h-[24rem] animate-pulse rounded-[1.75rem] bg-mist md:h-[72vh]" />
        <div className="mt-14 grid gap-14 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div className="h-12 w-3/4 animate-pulse rounded-2xl bg-mist" />
            <div className="h-6 w-1/2 animate-pulse rounded-full bg-mist" />
            <div className="h-14 w-48 animate-pulse rounded-2xl bg-mist" />
          </div>
          <div className="h-96 animate-pulse rounded-[1.75rem] bg-mist lg:col-span-5" />
        </div>
      </div>
    </section>
  );
}

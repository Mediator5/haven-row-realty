export default function Loading() {
  return (
    <section aria-busy="true" aria-label="Loading neighborhood guide">
      <div className="relative h-[88vh] min-h-[34rem] animate-pulse bg-mist-deep">
        <div className="container-x flex h-full flex-col justify-end pb-20">
          <div className="h-20 w-2/3 rounded-3xl bg-paper/40" />
          <div className="mt-4 h-6 w-1/3 rounded-full bg-paper/40" />
        </div>
      </div>
    </section>
  );
}

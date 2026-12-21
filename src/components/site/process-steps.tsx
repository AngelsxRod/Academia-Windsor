export function ProcessSteps({
  steps,
}: {
  steps: { title: string; description: string }[];
}) {
  return (
    <ol className="relative grid gap-8 md:grid-cols-2 lg:grid-cols-4">
      <span
        aria-hidden
        className="absolute top-8 right-[12%] left-[12%] hidden border-t-2 border-dashed border-white/25 lg:block"
      />
      {steps.map((step, i) => (
        <li key={step.title} className="relative text-center lg:text-left">
          <span className="font-display relative mx-auto grid size-16 place-items-center rounded-full bg-gold text-2xl font-semibold text-navy shadow-[0_0_0_8px_var(--navy)] lg:mx-0">
            {i + 1}
          </span>
          <h3 className="mt-5 text-xl font-semibold text-white">{step.title}</h3>
          <p className="mt-2 text-white/70">{step.description}</p>
        </li>
      ))}
    </ol>
  );
}

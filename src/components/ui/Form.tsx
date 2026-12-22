// Form design building blocks: layout only, no state or requests.
//
// FormCard   Narrow, centred glass card with a glowing heading.
//            Put your own <form> inside it.
// FormField  Label + your input + optional hint or error text.
//
// Classes for what you put inside:
//   inputs     "input w-full", "textarea w-full", "select w-full"
//   invalid    add "input-error" / "textarea-error"
//   submit     "btn btn-primary w-full"
//   spinner    <span className="loading loading-spinner" />
//   messages   "alert alert-error" / "alert alert-success"

export type FormCardT = {
  title?: string,
  children: React.ReactNode,

};

export function FormCard({ title, children }: FormCardT) {
  return (
    <section className="mx-auto w-full max-w-lg px-4 py-10">
      <div className="card glass">
        <div className="card-body gap-6">
          {title && <h1 className="neon-text text-2xl font-bold sm:text-3xl">{title}</h1>}
          {children}
        </div>
      </div>
    </section>
  );
}

export type FormFieldT = {
  children: React.ReactNode,
  label: string,
  htmlFor: string,
  hint?: string,
  error?: string,

};

export function FormField({ label, htmlFor, hint, error, children }: FormFieldT) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={htmlFor} className="text-base-content/90 text-sm font-medium">
          {label}
        </label>
      )}
      {children}
      {error ? (
        <p className="text-error text-xs">{error}</p>
      ) : (
        hint && <p className="text-base-content/60 text-xs">{hint}</p>
      )}
    </div>
  );
}

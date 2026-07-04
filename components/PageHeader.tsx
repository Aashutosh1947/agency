type PageHeaderProps = {
  eyebrow: string;
  title: string;
  copy: string;
};

export function PageHeader({ eyebrow, title, copy }: PageHeaderProps) {
  return (
    <header className="section pb-12 pt-32 sm:pt-36">
      <div className="container">
        <div className="max-w-4xl animate-fade-up">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-cyan">{eyebrow}</p>
          <h1 className="text-4xl font-black tracking-normal text-white sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">{copy}</p>
        </div>
      </div>
    </header>
  );
}

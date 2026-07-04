type FounderCardProps = {
  name: string;
  role: string;
  initials: string;
};

export function FounderCard({ name, role, initials }: FounderCardProps) {
  return (
    <article className="group rounded-lg border border-white/10 bg-white/[0.045] p-6 shadow-card backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-cyan/45 hover:shadow-glow">
      <div className="mb-5 grid h-16 w-16 place-items-center rounded-lg border border-cyan/25 bg-[linear-gradient(135deg,rgba(51,230,255,.18),rgba(93,245,199,.08))] text-lg font-black text-white">
        {initials}
      </div>
      <h3 className="text-xl font-bold text-white">{name}</h3>
      <p className="mt-2 text-sm font-semibold text-cyan">{role}</p>
    </article>
  );
}

export default function DesignApproach() {
  return (
    <section className="space-y-6">
      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
        Our Design Approach
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="space-y-2.5">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-6 w-6 items-center justify-center">
              <span className="absolute h-4 w-4 rounded-full bg-[#E11D48]/30 -translate-x-1 translate-y-1" />
              <span className="relative h-4 w-4 rounded-full bg-[#E11D48]" />
            </span>
            <h3 className="text-lg font-bold tracking-tight text-foreground">Purposeful</h3>
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Every pixel earns its place. We strip away visual noise so users can focus on what matters most — clarity, speed, and intent.
          </p>
        </div>

        <div className="space-y-2.5">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-6 w-6 items-center justify-center">
              <span className="absolute h-4 w-4 rotate-45 bg-[#E11D48]/30" />
              <span className="relative h-4 w-4 bg-[#E11D48]" />
            </span>
            <h3 className="text-lg font-bold tracking-tight text-foreground">Unmistakable</h3>
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Rooted in Rose-Crimson and Obsidian Charcoal, our visual language is confident, high-contrast, and immediately recognizable as Broadsage.
          </p>
        </div>

        <div className="space-y-2.5">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-6 w-6 items-center justify-center">
              <span className="absolute h-0 w-0 border-l-[10px] border-r-[10px] border-b-[17px] border-l-transparent border-r-transparent border-b-[#E11D48]/30" />
              <span className="relative translate-y-0.5 h-0 w-0 border-l-[7px] border-r-[7px] border-b-[12px] border-l-transparent border-r-transparent border-b-[#E11D48]" />
            </span>
            <h3 className="text-lg font-bold tracking-tight text-foreground">Adaptable</h3>
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Built on shared design tokens and open standards, Broadsage scales effortlessly across websites, developer docs, and enterprise portals.
          </p>
        </div>
      </div>
    </section>
  );
}

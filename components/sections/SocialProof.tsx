import Badge from "@/components/ui/Badge";

const stats = [
  { value: "2,400+", label: "Teams onboarded" },
  { value: "18M+", label: "Tasks automated" },
  { value: "99.9%", label: "Uptime SLA" },
  { value: "4.9/5", label: "Average rating" },
];

const logos = [
  "Stripe", "Notion", "Vercel", "Linear", "Figma", "Intercom",
];

export default function SocialProof() {
  return (
    <section className="py-20 border-y border-white/5 bg-surface/30">
      <div className="max-w-7xl mx-auto px-6">

        {/* Logos */}
        <div className="flex flex-col items-center gap-8">
          <Badge variant="muted">Trusted by teams at</Badge>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-14">
            {logos.map((logo) => (
              <span
                key={logo}
                className="text-muted font-bold text-lg tracking-tight opacity-40 hover:opacity-70 transition-opacity duration-200"
              >
                {logo}
              </span>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-white/5 my-16" />

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center text-center gap-1">
              <span className="text-4xl md:text-5xl font-black text-gradient">
                {stat.value}
              </span>
              <span className="text-sm text-muted">{stat.label}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
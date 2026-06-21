import Badge from "@/components/ui/Badge";
import { Zap, GitBranch, Shield, BarChart3, Plug, Clock } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "One-click automations",
    description:
      "Build powerful workflows in minutes with our drag-and-drop builder. No coding required, ever.",
    accent: "primary",
  },
  {
    icon: GitBranch,
    title: "Conditional logic",
    description:
      "Branch your workflows based on real-time data. Handle every edge case without breaking a sweat.",
    accent: "coral",
  },
  {
    icon: Plug,
    title: "200+ integrations",
    description:
      "Connect every tool your team already uses — Slack, Salesforce, HubSpot, Jira, and more out of the box.",
    accent: "primary",
  },
  {
    icon: BarChart3,
    title: "Real-time analytics",
    description:
      "See exactly how your automations are performing with live dashboards and actionable insights.",
    accent: "coral",
  },
  {
    icon: Shield,
    title: "Enterprise-grade security",
    description:
      "SOC 2 Type II certified. Your data is encrypted at rest and in transit, always.",
    accent: "primary",
  },
  {
    icon: Clock,
    title: "Run on any schedule",
    description:
      "Trigger workflows on a schedule, on an event, or on demand. You're in full control.",
    accent: "coral",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-28">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <Badge variant="primary">Features</Badge>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">
            Everything your team needs
            <br />
            <span className="text-gradient">to move faster</span>
          </h2>
          <p className="text-muted text-lg max-w-xl">
            Flowmatic gives you the building blocks to automate any process —
            from simple task routing to complex multi-step workflows.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            const isPrimary = feature.accent === "primary";
            return (
              <div
                key={feature.title}
                className="group relative p-6 rounded-2xl border border-white/5 bg-surface/50 hover:border-white/10 hover:bg-surface transition-all duration-300"
              >
                {/* Glow on hover */}
                <div
                  className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none ${
                    isPrimary ? "glow-primary" : "glow-coral"
                  }`}
                />

                <div
                  className={`inline-flex items-center justify-center w-10 h-10 rounded-xl mb-4 ${
                    isPrimary
                      ? "bg-primary/15 text-primary"
                      : "bg-coral/15 text-coral"
                  }`}
                >
                  <Icon size={20} />
                </div>

                <h3 className="text-base font-bold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
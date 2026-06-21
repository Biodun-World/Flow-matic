import Badge from "@/components/ui/Badge";
import { MousePointer, Workflow, Rocket } from "lucide-react";

const steps = [
  {
    icon: MousePointer,
    title: "Connect your tools",
    description:
      "Link your existing stack in seconds. Flowmatic supports 200+ apps out of the box with zero setup friction.",
  },
  {
    icon: Workflow,
    title: "Build your workflow",
    description:
      "Use our visual builder to map out exactly what should happen, when, and for who. No code, no guesswork.",
  },
  {
    icon: Rocket,
    title: "Ship and scale",
    description:
      "Activate your workflow and watch it run. Monitor performance in real time and scale to millions of executions.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-28 bg-surface/20">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="flex flex-col items-center text-center gap-4 mb-20">
          <Badge variant="coral">How it works</Badge>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">
            Up and running
            <br />
            <span className="text-gradient">in under 10 minutes</span>
          </h2>
          <p className="text-muted text-lg max-w-xl">
            No lengthy onboarding. No dedicated ops team required. Just connect,
            build, and go.
          </p>
        </div>

        {/* Steps */}
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Connector line (desktop only) */}
          <div className="hidden md:block absolute top-10 left-1/4 right-1/4 h-px bg-gradient-to-r from-primary via-coral to-primary opacity-20" />

          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="relative flex flex-col items-center text-center gap-4 p-8 rounded-2xl border border-white/5 bg-surface/50"
              >
                {/* Step number */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-background border border-white/10 flex items-center justify-center text-xs font-black text-muted">
                  {index + 1}
                </div>

                <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mt-2">
                  <Icon size={24} />
                </div>

                <h3 className="text-xl font-bold text-foreground">{step.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{step.description}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
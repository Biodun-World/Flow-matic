"use client";

import { useState } from "react";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Starter",
    monthlyPrice: 49,
    yearlyPrice: 39,
    description: "Perfect for small teams getting started with automation.",
    features: [
      "Up to 5 workflows",
      "2,000 executions/month",
      "10 integrations",
      "Email support",
      "Basic analytics",
    ],
    cta: "Get started",
    highlight: false,
  },
  {
    name: "Growth",
    monthlyPrice: 129,
    yearlyPrice: 99,
    description: "For fast-moving teams that need more power and flexibility.",
    features: [
      "Unlimited workflows",
      "50,000 executions/month",
      "All 200+ integrations",
      "Priority support",
      "Advanced analytics",
      "Conditional logic",
      "Custom webhooks",
    ],
    cta: "Start free trial",
    highlight: true,
  },
  {
    name: "Enterprise",
    monthlyPrice: null,
    yearlyPrice: null,
    description: "Custom solutions for large teams with complex requirements.",
    features: [
      "Unlimited everything",
      "Dedicated success manager",
      "SSO & SAML",
      "SOC 2 compliance",
      "Custom SLA",
      "On-premise option",
      "99.99% uptime",
    ],
    cta: "Talk to sales",
    highlight: false,
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className="py-28">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="flex flex-col items-center text-center gap-4 mb-12">
          <Badge variant="primary">Pricing</Badge>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">
            Simple, transparent
            <br />
            <span className="text-gradient">pricing that scales</span>
          </h2>
          <p className="text-muted text-lg max-w-xl">
            No hidden fees. No surprises. Start free, upgrade when you need to.
          </p>

          {/* Toggle */}
          <div className="flex items-center gap-3 mt-2">
            <span className={cn("text-sm", !yearly ? "text-foreground" : "text-muted")}>
              Monthly
            </span>
            <button
              onClick={() => setYearly(!yearly)}
              className={cn(
                "relative w-12 h-6 rounded-full transition-colors duration-300",
                yearly ? "bg-primary" : "bg-white/10"
              )}
            >
              <span
                className={cn(
                  "absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-300",
                  yearly ? "left-7" : "left-1"
                )}
              />
            </button>
            <span className={cn("text-sm", yearly ? "text-foreground" : "text-muted")}>
              Yearly
            </span>
            <Badge variant="coral">Save 20%</Badge>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                "relative rounded-2xl border p-8 flex flex-col gap-6 transition-all duration-300",
                plan.highlight
                  ? "border-primary bg-primary/5 glow-primary scale-105"
                  : "border-white/5 bg-surface/50"
              )}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <Badge variant="primary">Most popular</Badge>
                </div>
              )}

              {/* Plan name & price */}
              <div className="flex flex-col gap-1">
                <span className="text-sm font-semibold text-muted uppercase tracking-widest">
                  {plan.name}
                </span>
                <div className="flex items-end gap-1 mt-2">
                  {plan.monthlyPrice ? (
                    <>
                      <span className="text-5xl font-black text-foreground">
                        ${yearly ? plan.yearlyPrice : plan.monthlyPrice}
                      </span>
                      <span className="text-muted mb-2">/mo</span>
                    </>
                  ) : (
                    <span className="text-4xl font-black text-foreground">Custom</span>
                  )}
                </div>
                <p className="text-sm text-muted">{plan.description}</p>
              </div>

              {/* Features */}
              <ul className="flex flex-col gap-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm text-foreground/80">
                    <Check size={15} className="text-primary shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.highlight ? "primary" : "outline"}
                size="md"
                className="w-full mt-auto"
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
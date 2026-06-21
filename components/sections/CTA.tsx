import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-28 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[200px] rounded-full bg-coral/15 blur-[80px]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 flex flex-col items-center text-center gap-8">
        <Badge variant="coral">Get started today</Badge>

        <h2 className="text-4xl md:text-6xl font-black tracking-tight leading-[1.05]">
          Stop doing manually
          <br />
          what <span className="text-gradient">Flowmatic can do</span>
          <br />
          in seconds.
        </h2>

        <p className="text-muted text-lg max-w-xl">
          Join 2,400+ teams already saving hours every week. Free for 30 days,
          no credit card required.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center">
          <Button size="lg" variant="primary">
            Start for free <ArrowRight size={18} className="ml-2" />
          </Button>
          <Button size="lg" variant="outline">
            Book a demo
          </Button>
        </div>

        <p className="text-xs text-muted">
          Free 30-day trial · No credit card required · Cancel anytime
        </p>
      </div>
    </section>
  );
}
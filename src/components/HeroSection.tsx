import { Button } from "@/components/ui/button";
import { ArrowRight, GraduationCap, Users, Award } from "lucide-react";
import campusHero from "@/assets/campus-hero.jpg";

const stats = [
  { icon: GraduationCap, label: "Programs", value: "40+" },
  { icon: Users, label: "Students", value: "10,000+" },
  { icon: Award, label: "Years Legacy", value: "75+" },
];

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={campusHero}
          alt="BMS College Campus"
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 hero-gradient opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent" />
      </div>

      {/* Animated orbs */}
      <div className="absolute top-1/4 right-1/4 w-72 h-72 rounded-full bg-accent/10 blur-3xl animate-float" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-3xl animate-float-delayed" />

      <div className="container mx-auto px-4 relative z-10 pt-24">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm text-primary-foreground/90 mb-6 animate-fade-in-up">
            <span className="w-2 h-2 rounded-full bg-accent animate-glow-pulse" />
            Admissions Open 2026-27
          </div>

          <h1 className="font-display text-5xl md:text-7xl font-bold text-primary-foreground leading-tight mb-6 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            Shaping the
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent to-amber-300">
              Future
            </span>{" "}
            of Innovation
          </h1>

          <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-xl animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            BMS College of Engineering — where tradition meets cutting-edge technology. Join 75+ years of academic excellence in the heart of Bengaluru.
          </p>

          <div className="flex flex-wrap gap-4 mb-16 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <Button size="lg" className="font-display text-base gap-2 bg-accent text-accent-foreground hover:bg-accent/90 glow-accent">
              Explore Programs <ArrowRight className="w-4 h-4" />
            </Button>
            <Button size="lg" variant="outline" className="font-display text-base border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
              Virtual Tour
            </Button>
          </div>

          {/* Stats */}
          <div className="flex gap-8 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl glass-card flex items-center justify-center">
                  <stat.icon className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <div className="font-display font-bold text-2xl text-primary-foreground">{stat.value}</div>
                  <div className="text-sm text-primary-foreground/60">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in" style={{ animationDelay: "1s" }}>
        <span className="text-xs text-primary-foreground/50 tracking-widest uppercase">Scroll</span>
        <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/30 flex justify-center pt-2">
          <div className="w-1 h-3 rounded-full bg-primary-foreground/50 animate-bounce" />
        </div>
      </div>
    </section>
  );
}

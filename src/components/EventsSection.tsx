import { useState } from "react";
import ScrollReveal from "@/components/ScrollReveal";
import { Calendar, Tag, ArrowRight } from "lucide-react";

const events = [
  { title: "TechFest 2026", date: "Apr 15-17, 2026", category: "Technical", desc: "Annual technical festival featuring hackathons, workshops, and expert talks.", featured: true },
  { title: "Cultural Night", date: "Mar 28, 2026", category: "Cultural", desc: "A celebration of art, music, and dance performances by students." },
  { title: "Research Symposium", date: "May 5, 2026", category: "Academic", desc: "Showcase of undergraduate and postgraduate research projects." },
  { title: "Industry Connect", date: "Apr 22, 2026", category: "Career", desc: "Networking event with top tech companies and recruiters." },
  { title: "Sports Meet", date: "Mar 10-12, 2026", category: "Sports", desc: "Inter-departmental sports tournament across 15+ disciplines." },
  { title: "Startup Showcase", date: "May 15, 2026", category: "Innovation", desc: "Student-led startups pitch to investors and mentors." },
];

const categories = ["All", "Technical", "Cultural", "Academic", "Career", "Sports", "Innovation"];

export default function EventsSection() {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? events : events.filter((e) => e.category === filter);

  return (
    <section id="events" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="text-sm font-display font-semibold text-accent uppercase tracking-widest">What's Happening</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-3 mb-4">
              Events & <span className="gradient-text">News</span>
            </h2>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  filter === cat
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((event, i) => (
            <ScrollReveal key={event.title} delay={i * 80}>
              <div className="group rounded-2xl border border-border bg-card p-6 hover:shadow-elevated transition-all duration-300 cursor-pointer h-full flex flex-col">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium flex items-center gap-1">
                    <Tag className="w-3 h-3" /> {event.category}
                  </span>
                </div>
                <h3 className="font-display font-semibold text-lg text-foreground mb-2">{event.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 flex-1">{event.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> {event.date}
                  </span>
                  <span className="text-sm font-medium text-primary flex items-center gap-1 group-hover:gap-2 transition-all">
                    Details <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

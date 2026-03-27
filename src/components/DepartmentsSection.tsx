import ScrollReveal from "@/components/ScrollReveal";
import { Monitor, Cpu, Cog, Building2, Database, FlaskConical, ArrowRight } from "lucide-react";

const departments = [
  { icon: Monitor, name: "Computer Science", students: "800+", desc: "AI, ML, cybersecurity, and full-stack development programs.", color: "from-blue-500/20 to-indigo-500/20" },
  { icon: Cpu, name: "Electronics & Communication", students: "600+", desc: "VLSI, embedded systems, IoT, and communication technologies.", color: "from-emerald-500/20 to-teal-500/20" },
  { icon: Cog, name: "Mechanical Engineering", students: "500+", desc: "Robotics, thermal engineering, manufacturing, and design.", color: "from-orange-500/20 to-amber-500/20" },
  { icon: Building2, name: "Civil Engineering", students: "400+", desc: "Structural, environmental, and transportation engineering.", color: "from-rose-500/20 to-pink-500/20" },
  { icon: Database, name: "Information Science", students: "700+", desc: "Data science, cloud computing, and software engineering.", color: "from-violet-500/20 to-purple-500/20" },
  { icon: FlaskConical, name: "Biotechnology", students: "300+", desc: "Genetic engineering, bioinformatics, and pharmaceuticals.", color: "from-cyan-500/20 to-sky-500/20" },
];

export default function DepartmentsSection() {
  return (
    <section id="departments" className="py-24 bg-card">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="text-sm font-display font-semibold text-accent uppercase tracking-widest">Academics</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-3 mb-4">
              Our <span className="gradient-text">Departments</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              World-class departments offering cutting-edge programs in engineering and technology.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {departments.map((dept, i) => (
            <ScrollReveal key={dept.name} delay={i * 100}>
              <div className="group relative rounded-2xl border border-border bg-background p-6 hover:shadow-elevated transition-all duration-300 cursor-pointer overflow-hidden h-full">
                <div className={`absolute inset-0 bg-gradient-to-br ${dept.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                    <dept.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-display font-semibold text-xl text-foreground mb-2">{dept.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{dept.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-accent">{dept.students} Students</span>
                    <div className="flex items-center gap-1 text-sm font-medium text-primary group-hover:gap-2 transition-all">
                      Learn More <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-display font-bold text-lg">B</span>
              </div>
              <span className="font-display font-bold text-xl text-foreground">BMS College</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              BMS College of Engineering — shaping the future through innovation, research, and excellence in education since 1946.
            </p>
          </div>

          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {["About Us", "Departments", "Admissions", "Campus Life", "Research", "Placements"].map((l) => (
                <li key={l}>
                  <a href="#" className="hover:text-foreground transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">Departments</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {["Computer Science", "Electronics", "Mechanical", "Civil", "Information Science", "Biotechnology"].map((d) => (
                <li key={d}>
                  <a href="#" className="hover:text-foreground transition-colors">{d}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                Bull Temple Rd, Basavanagudi, Bengaluru, Karnataka 560019
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 shrink-0" />
                +91 80 2662 2130
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 shrink-0" />
                info@bmsce.ac.in
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} BMS College of Engineering. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

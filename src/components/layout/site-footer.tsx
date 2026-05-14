import Link from "next/link";
import { Activity, Mail, MapPin, Phone } from "lucide-react";

const links = [
  { href: "/explore", label: "Find Doctors" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/help", label: "Help Center" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" }
];

export function SiteFooter() {
  return (
    <footer className="border-t bg-card">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div className="space-y-4">
          <Link href="/" className="flex items-center gap-2 font-bold">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-primary text-primary-foreground">
              <Activity className="h-5 w-5" />
            </span>
            <span>MediConnect Care</span>
          </Link>
          <p className="max-w-md text-sm leading-6 text-muted-foreground">
            A modern hospital and telemedicine platform for appointments, secure reports, prescriptions, payments, and AI-assisted patient engagement.
          </p>
        </div>
        <div>
          <h3 className="mb-4 font-semibold">Platform</h3>
          <div className="grid gap-3 text-sm text-muted-foreground">
            {links.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-foreground">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-4 font-semibold">Clinic Support</h3>
          <div className="space-y-3 text-sm text-muted-foreground">
            <p className="flex items-center gap-2"><Phone className="h-4 w-4" /> +880 1700 000 000</p>
            <p className="flex items-center gap-2"><Mail className="h-4 w-4" /> care@mediconnect.health</p>
            <p className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Dhaka Medical District, Bangladesh</p>
          </div>
        </div>
      </div>
      <div className="border-t px-4 py-5 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} MediConnect Care. Built for secure patient-centered healthcare.
      </div>
    </footer>
  );
}

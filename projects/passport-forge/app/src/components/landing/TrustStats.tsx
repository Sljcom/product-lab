import { Shield, Package, Globe, Clock } from "lucide-react";

interface StatItem {
  icon: React.ElementType;
  value: string;
  label: string;
}

const stats: StatItem[] = [
  {
    icon: Package,
    value: "10,000+",
    label: "Passports Created",
  },
  {
    icon: Shield,
    value: "98%",
    label: "Compliance Rate",
  },
  {
    icon: Globe,
    value: "27",
    label: "EU Countries Served",
  },
  {
    icon: Clock,
    value: "<10 min",
    label: "Avg. Passport Creation",
  },
];

export default function TrustStats() {
  return (
    <section className="py-10 px-4 bg-forge-blue/[0.03]">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="mx-auto w-10 h-10 rounded-full bg-forge-teal/10 flex items-center justify-center mb-2">
                <stat.icon className="h-5 w-5 text-forge-teal" />
              </div>
              <p className="font-serif text-2xl sm:text-3xl text-ink">{stat.value}</p>
              <p className="text-xs text-slate mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

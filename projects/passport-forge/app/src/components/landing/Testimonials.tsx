import { Star } from "lucide-react";
import Card from "@/components/ui/Card";

interface Testimonial {
  name: string;
  role: string;
  location: string;
  quote: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    name: "Elena V.",
    role: "Independent Fashion Designer",
    location: "Milan, Italy",
    quote:
      "I was quoted over $500/month by other DPP solutions. PassportForge let me get my entire collection compliant in a single afternoon — for free. The passport pages look so good that my customers actually engage with them.",
    rating: 5,
  },
  {
    name: "Marco T.",
    role: "Etsy Ceramics Seller",
    location: "Porto, Portugal",
    quote:
      "As a one-person studio, I don't have time for complex software. The guided wizard made it easy to add my material sourcing story. My customers love scanning the QR code and seeing where the clay comes from.",
    rating: 5,
  },
  {
    name: "Sofia L.",
    role: "Handmade Jewelry Maker",
    location: "Berlin, Germany",
    quote:
      "The compliance deadline was stressing me out until I found PassportForge. Created passports for all 8 of my products in under an hour. The origin story feature is perfect for sharing my craft process.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-16 px-4 bg-white border-y border-cloud">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-serif text-2xl sm:text-3xl text-ink text-center mb-3">
          Loved by makers across Europe
        </h2>
        <p className="text-center text-slate mb-12 max-w-xl mx-auto">
          Small brands and artisans trust PassportForge to handle their EU compliance.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <Card key={t.name} className="flex flex-col">
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 text-craft-gold fill-craft-gold"
                  />
                ))}
              </div>
              <blockquote className="text-sm text-charcoal leading-relaxed flex-1 mb-4">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div className="border-t border-cloud pt-3">
                <p className="text-sm font-medium text-ink">{t.name}</p>
                <p className="text-xs text-slate">
                  {t.role} &middot; {t.location}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

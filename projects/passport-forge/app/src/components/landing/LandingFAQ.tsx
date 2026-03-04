import Accordion from "@/components/ui/Accordion";

const FAQ_ITEMS = [
  {
    question: "What is a Digital Product Passport (DPP)?",
    answer:
      "A Digital Product Passport is a digital record that contains information about a product's materials, origin, manufacturing, care, and sustainability data. The EU's ESPR regulation requires DPPs for products sold in the EU, starting with textiles, footwear, and batteries in 2026-2027.",
  },
  {
    question: "Do I need to comply with the EU DPP regulation?",
    answer:
      "If you sell physical products in the EU — even from outside the EU — you'll need to comply. Textiles, footwear, and batteries are first (2026-2027), with all product categories following by 2030. It's smart to start preparing now.",
  },
  {
    question: "Is PassportForge free to use?",
    answer:
      "Yes! The free plan lets you create up to 10 product passports with hosted pages and QR codes — no credit card required. Upgrade to Pro ($9/month) for unlimited products, custom branding, and scan analytics.",
  },
  {
    question: "How long does it take to create a passport?",
    answer:
      "Most users create their first passport in under 10 minutes. The guided wizard walks you through each section step by step — no technical knowledge needed. You just answer plain questions about your product.",
  },
  {
    question: "What happens when a customer scans the QR code?",
    answer:
      "They see a beautiful, mobile-friendly passport page showing your product's materials, origin story, care instructions, and sustainability credentials. It's designed to build trust and tell your brand story — not just a compliance checkbox.",
  },
  {
    question: "Can I customize how my passport pages look?",
    answer:
      "Pro and Studio subscribers can set a custom accent color, upload their brand logo, and remove the PassportForge footer. Your passport pages become an extension of your brand identity.",
  },
];

export default function LandingFAQ() {
  return (
    <section className="py-16 px-4">
      <div className="max-w-2xl mx-auto">
        <h2 className="font-serif text-2xl sm:text-3xl text-ink text-center mb-3">
          Frequently asked questions
        </h2>
        <p className="text-center text-slate mb-10">
          Everything you need to know about Digital Product Passports and PassportForge.
        </p>
        <Accordion items={FAQ_ITEMS} />
      </div>
    </section>
  );
}

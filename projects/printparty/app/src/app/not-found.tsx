import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { NotFoundBalloon } from "@/components/illustrations/NotFoundBalloon";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main>
        <Container>
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center py-20">
            <NotFoundBalloon />
            <h1 className="font-heading font-bold text-3xl text-brand-charcoal mt-8 mb-3">
              Looks like this page floated away
            </h1>
            <p className="text-stone-500 font-sans text-base mb-8 max-w-sm">
              The page you&apos;re looking for doesn&apos;t exist — but we can still make you
              a great printable.
            </p>
            <Link href="/create">
              <Button size="lg">Back to the Generator</Button>
            </Link>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}

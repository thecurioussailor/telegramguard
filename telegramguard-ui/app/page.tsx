import { Hero } from "@/components/hero";
import { Features } from "@/components/features";

export default function Home() {
  return (
    <main className="flex flex-col">
      <Hero />
      <Features />
    </main>
  );
}

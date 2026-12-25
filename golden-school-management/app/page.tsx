import { HeroSection } from "@/components/hero/hero-section";
import { ApplicationShell } from "@/components/layouts/application-shell";

export default function Home() {
  return (
    <ApplicationShell>
      <HeroSection />
    </ApplicationShell>
  );
}

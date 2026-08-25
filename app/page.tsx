import { SiteNav } from "@/components/site/nav";
import { Hero } from "@/components/site/hero";
import { ClientMarquee } from "@/components/site/marquee";
import { Services } from "@/components/site/services";
import { Works } from "@/components/site/works";
import { Process } from "@/components/site/process";
import { Team } from "@/components/site/team";
import { Contact } from "@/components/site/contact";
import { SiteFooter } from "@/components/site/footer";

export default function Page() {
  return (
    <>
      <SiteNav />
      <main className="flex-1">
        <Hero />
        <ClientMarquee />
        <Services />
        <Works />
        <Process />
        <Team />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}

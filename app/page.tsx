import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Tours } from "@/components/Tours";
import { Booking } from "@/components/Booking";
import { Offers } from "@/components/Offers";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { getSiteData } from "@/lib/store";

export const dynamic = 'force-dynamic'; // Since we read from file system that might change

export default function Home() {
  const data = getSiteData();

  return (
    <main className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <Hero data={data.hero} />
      <About data={data.about} />
      <Services />
      <Tours data={data.tours} />
      <Booking />
      <Offers data={data.offers} />
      <Contact />
      <Footer />
    </main>
  );
}

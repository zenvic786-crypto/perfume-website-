import Hero from "@/components/Hero";
import Story from "@/components/Story";
import Collection from "@/components/Collection";
import NotesPyramid from "@/components/NotesPyramid";
import Waitlist from "@/components/Waitlist";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-ink text-parchment">
      <Hero />
      <Story />
      <Collection />
      <NotesPyramid />
      <Waitlist />
      <Footer />
    </main>
  );
}

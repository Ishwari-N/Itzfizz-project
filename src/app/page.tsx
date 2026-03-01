import Hero from "@/components/Hero";

export default function Home() {
  return (
    <main className="bg-[#0a0a0a]">
      <Hero />

      {/* Spacer to allow scrolling */}
      <div className="h-[100vh] flex items-center justify-center bg-[#0a0a0a]">
        <h2 className="text-white/20 text-2xl font-light tracking-tighter uppercase">
          End of Experience
        </h2>
      </div>
    </main>
  );
}

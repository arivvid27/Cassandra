import { CursorGlow } from "./CursorGlow";
import { Nav } from "./Nav";
import { Hero } from "./Hero";
import { Dossier } from "./Dossier";
import { Problem } from "./Problem";
import { How } from "./How";
import { Compare } from "./Compare";
import { Stats } from "./Stats";
import { Attack } from "./Attack";
import { Install } from "./Install";
import { Caveats } from "./Caveats";
import { Footer } from "./Footer";

export function Landing() {
  return (
    <>
      <CursorGlow />
      <Nav />
      <main className="relative overflow-x-clip">
        <Hero />
        <Dossier />
        <Problem />
        <How />
        <Compare />
        <Stats />
        <Attack />
        <Install />
        <Caveats />
      </main>
      <Footer />
    </>
  );
}

import { AdventCalendar } from "./components/AdventCalendar";
import { Landscape, Lights, Moon } from "./components/Scenery";
import { Snow } from "./components/Snow";

export default function Home() {
  return (
    <div className="pagina">
      <Moon />
      <Snow />
      <Lights />
      <AdventCalendar />
      <Landscape />
    </div>
  );
}

import { AdventCalendar } from "./components/AdventCalendar";
import { Snow } from "./components/Snow";

export default function Home() {
  return (
    <div className="pagina">
      <Snow />
      <AdventCalendar />
    </div>
  );
}

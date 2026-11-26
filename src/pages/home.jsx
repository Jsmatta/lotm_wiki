import { Link } from "react-router-dom";
import { usePageTitle } from "../utils/usePageTitle.js";
import { volumeTitle } from "../config/volumes.js";
import { EXPLORE_SECTIONS } from "../config/categories.js";
import { useSelectedVolume } from "../utils/volumeContext.jsx";
import Icon from "../components/icon.jsx";

const NOVEL_URL = "https://www.webnovel.com/book/11022733006234505";

export default function HomePage() {
  const selectedVolume = useSelectedVolume();
  usePageTitle("LOTM Wiki");

  return (
    <main className="container mx-auto px-3 sm:px-6 space-y-14">
      <section className="space-y-5 py-6 sm:py-10">
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight">
          Lord of the Mysteries
        </h1>
        <p className="max-w-xl text-base-content/80 leading-relaxed">
          Explore the characters, pathways, artifacts, and lore of the novel.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link to="/characters" className="btn btn-primary rounded-none font-mono font-bold">
            Browse characters
          </Link>
          <a
            href={NOVEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline rounded-none font-mono font-bold"
          >
            Read the novel
          </a>
        </div>
      </section>

      <section>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h2 className="text-3xl font-black font-mono">Explore the Wiki</h2>
          <Link to="/search" className="link text-primary font-mono">Search the wiki</Link>
        </div>

        {/* //changed these to links in a directory so the categories are easier to scan */}
        <ul className="grid sm:grid-cols-2 sm:gap-x-8">
          {EXPLORE_SECTIONS.map(({ label, path, icon }) => (
            <li key={path} className="border-b border-base-content/20">
              <Link to={path} className="flex items-center gap-3 py-3 font-mono font-bold hover:text-primary focus-visible:text-primary">
                <Icon path={icon} className="h-5 w-5 text-primary" />
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-black font-mono">Spoiler settings</h2>
        <p className="max-w-xl leading-relaxed text-base-content/80">
          Your selected reading point is <strong>{volumeTitle(selectedVolume)}</strong>.
          Use the volume selector in the navigation bar to reveal entries and article sections as you read.
        </p>
      </section>
    </main>
  );
}

import { Link } from "react-router-dom";
import { usePageTitle } from "../utils/usePageTitle.js";
import { VOLUMES } from "../config/volumes.js";
import { useSelectedVolume } from "../utils/volumeContext.jsx";

export default function VolumesPage() {
  const selectedVolume = useSelectedVolume();
  usePageTitle("Volumes");

  return (
    <main className="container mx-auto px-3 sm:px-6">
      <h1 className="text-3xl sm:text-4xl font-black uppercase font-mono tracking-tight">
        Story Volumes
      </h1>
      <p className="mt-2 mb-6 text-base-content/80">
        Use the volume selector in the navigation bar to reveal entries through your current volume.
      </p>

      {/* //kept the book numbers in the volume list because they identify each reading milestone */}
      <ul className="max-w-2xl divide-y divide-base-content/20 border-y border-base-content/20">
        {VOLUMES.map((volume, index) => (
          <li key={volume} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3">
            <span className="font-mono font-bold">
              {index > 0 && `Volume ${index}: `}
              {volume}
            </span>
            {index === selectedVolume && (
              <span className="text-sm font-bold text-primary">Current reading point</span>
            )}
          </li>
        ))}
      </ul>

      <Link to="/characters" className="link text-primary font-mono inline-block mt-6">
        Browse characters at your selected volume
      </Link>
    </main>
  );
}

import { useCallback, useMemo } from "preact/hooks";
import { Link, useLocation } from "react-router-dom";
import { usePageTitle } from "../utils/usePageTitle.js";
import { useAsyncData } from "../utils/useAsyncData.js";
import { getAllItems } from "../utils/wikiContent.js";
import { useSelectedVolume } from "../utils/volumeContext.jsx";
import LoadingPage from "../components/loadingPage.jsx";

const EMPTY_ITEMS = [];

export default function SearchPage() {
  const selectedVolume = useSelectedVolume();
  const location = useLocation();
  const query = useMemo(
    () => new URLSearchParams(location.search).get("q") || "",
    [location.search],
  );

  usePageTitle("Search");

  const load = useCallback(() => getAllItems(selectedVolume), [selectedVolume]);
  const { data: items, loading } = useAsyncData(load, [selectedVolume], EMPTY_ITEMS);

  const visibleItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return EMPTY_ITEMS;

    return items.filter((item) => item.searchText.includes(normalizedQuery));
  }, [items, query]);

  if (loading) {
    return <LoadingPage message="Building search index…" />;
  }

  return (
    <div className="min-h-screen">
      <main className="container mx-auto px-3 sm:px-6">
        <h1 className="text-3xl sm:text-4xl font-black uppercase font-mono tracking-tight mb-4">
          Search the Wiki
        </h1>

        {!query ? (
          <p className="text-base-content/80">
            Open search in the navigation bar to find characters, pathways, and other entries.
          </p>
        ) : visibleItems.length === 0 ? (
          <p className="text-base-content/80">
            No entries match “{query}” at Volume {selectedVolume}.
          </p>
        ) : (
          <>
            <p className="text-base-content/80 mb-4">Results for “{query}”</p>
            {/* //used the same row layout as the category lists so results are easy to scan */}
            <ul className="max-w-3xl divide-y divide-base-content/20 border-y border-base-content/20">
              {visibleItems.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="block py-4 hover:bg-base-200 focus-visible:bg-base-200 group"
                  >
                    <h2 className="text-lg font-bold font-mono group-hover:text-primary group-focus-visible:text-primary">
                      {item.name}
                    </h2>
                    <p className="mt-1 text-xs text-base-content/70">
                      {item.label} introduced in Volume {item.introducedInVolume}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </main>
    </div>
  );
}

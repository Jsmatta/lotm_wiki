import { memo, useCallback, useDeferredValue, useMemo, useState } from "preact/compat";
import { Link } from "react-router-dom";
import { usePageTitle } from "../utils/usePageTitle.js";
import { useAsyncData } from "../utils/useAsyncData.js";
import { getCategoryItems } from "../utils/wikiContent.js";
import { truncateText } from "../utils/textUtils.js";
import { getCategory } from "../config/categories.js";
import { ICON_PATHS } from "../config/icons.js";
import { useSelectedVolume } from "../utils/volumeContext.jsx";
import Icon from "./icon.jsx";
import LoadingPage from "./loadingPage.jsx";
import NotFoundPage from "../pages/notFound.jsx";

const EMPTY_ITEMS = [];

//switched entries to rows so images and metadata don't need separate cards
const WikiListEntry = memo(function WikiListEntry({ item }) {
  const preview = useMemo(() => truncateText(item.plainText, 160), [item]);

  return (
    <li>
      <Link
        to={item.href}
        className="flex items-start gap-4 py-4 hover:bg-base-200 focus-visible:bg-base-200 group"
      >
        {item.image && (
          <img
            src={item.image}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-20 w-16 shrink-0 object-cover object-top"
          />
        )}
        <div className="min-w-0">
          <h2 className="text-lg font-bold font-mono group-hover:text-primary group-focus-visible:text-primary">
            {item.name}
          </h2>
          <p className="mt-1 text-xs text-base-content/70">
            {item.label} introduced in Volume {item.introducedInVolume}
          </p>
          {preview && <p className="mt-2 text-sm text-base-content/80">{preview}</p>}
        </div>
      </Link>
    </li>
  );
});

/**
 * List and search view shared by every content category. Routed from
 * `src/app.jsx` with just a category key; all copy comes from the registry.
 */
export default function WikiListPage({ category }) {
  const config = getCategory(category);
  const selectedVolume = useSelectedVolume();
  const [query, setQuery] = useState("");
  // Typing stays responsive while the (potentially long) list re-filters.
  const deferredQuery = useDeferredValue(query);

  usePageTitle(config?.title);

  const load = useCallback(
    () => getCategoryItems(category, selectedVolume),
    [category, selectedVolume],
  );
  const { data: items, loading } = useAsyncData(load, [category, selectedVolume], EMPTY_ITEMS);

  const visibleItems = useMemo(() => {
    const normalizedQuery = deferredQuery.trim().toLowerCase();

    if (!normalizedQuery) {
      return items;
    }

    // `searchText` is pre-lowercased and memoized per item, so a keystroke is
    // one substring scan per entry rather than a rebuild of the haystack.
    return items.filter((item) => item.searchText.includes(normalizedQuery));
  }, [items, deferredQuery]);

  if (!config) {
    return <NotFoundPage />;
  }

  if (loading) {
    return <LoadingPage message={`Gathering ${config.title.toLowerCase()}…`} />;
  }

  return (
    <div className="min-h-screen">
      <main className="container mx-auto px-3 sm:px-6">
        <header className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between mb-6">
          <div>
            <h1 className="text-3xl sm:text-4xl font-black uppercase font-mono tracking-tight">
              {config.title}
            </h1>
            <p className="mt-2 max-w-2xl text-base-content/80">{config.description}</p>
          </div>

          <label className="input input-bordered rounded-none border-2 border-base-content focus-within:border-primary flex items-center gap-2 w-full lg:w-80 bg-base-100">
            <Icon path={ICON_PATHS.search} className="h-4 w-4 opacity-70" />
            <input
              type="search"
              className="grow font-mono text-sm focus:outline-none"
              aria-label={`Search ${config.title.toLowerCase()}`}
              placeholder={`Search ${config.title.toLowerCase()}…`}
              value={query}
              onInput={(event) => setQuery(event.currentTarget.value)}
            />
          </label>
        </header>

        {items.length === 0 ? (
          <p className="text-base-content/80">
            No {config.title.toLowerCase()} are available at Volume {selectedVolume}.
          </p>
        ) : visibleItems.length === 0 ? (
          <p className="text-base-content/80">
            No entries match “{deferredQuery}”.
          </p>
        ) : (
          <ul className="max-w-3xl divide-y divide-base-content/20 border-y border-base-content/20">
            {visibleItems.map((item) => (
              <WikiListEntry key={item.id} item={item} />
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}

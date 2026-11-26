import { useCallback, useMemo } from "preact/hooks";
import { Link, useParams } from "react-router-dom";
import { usePageTitle } from "../utils/usePageTitle.js";
import { useAsyncData } from "../utils/useAsyncData.js";
import { getCategoryItem } from "../utils/wikiContent.js";
import { getWikiReferences } from "../utils/wikiReferences.js";
import { getExternalReferences } from "../utils/externalReferences.js";
import { MarkdownRenderer } from "../utils/MarkdownRenderer.jsx";
import { getCategory } from "../config/categories.js";
import { useSelectedVolume } from "../utils/volumeContext.jsx";
import LoadingPage from "./loadingPage.jsx";
import NotFoundPage from "../pages/notFound.jsx";

const EMPTY_RESULT = { item: null, references: [] };

/**
 * Single-entry view shared by every content category, routed as
 * `/:category/:id` where `id` is the markdown filename.
 */
export default function WikiDetailPage({ category }) {
  const config = getCategory(category);
  const selectedVolume = useSelectedVolume();
  const { id } = useParams();
  const currentPath = config ? `${config.route}/${id}` : null;

  const load = useCallback(async () => {
    const [item, references] = await Promise.all([
      getCategoryItem(category, id, selectedVolume),
      getWikiReferences(selectedVolume),
    ]);

    return item ? { item, references } : EMPTY_RESULT;
  }, [category, id, selectedVolume]);

  const { data, loading } = useAsyncData(
    load,
    [category, id, selectedVolume],
    EMPTY_RESULT,
  );
  const { item, references } = data;

  const externalReferences = useMemo(
    () => (item ? getExternalReferences(item.name) : []),
    [item],
  );

  usePageTitle(item ? item.name : config?.singular);

  if (!config) {
    return <NotFoundPage />;
  }

  if (loading) {
    return <LoadingPage message={`Opening ${config.singular.toLowerCase()} record…`} />;
  }

  if (!item) {
    return (
      <div className="min-h-screen">
        <main className="container mx-auto px-3 sm:px-6">
          <h1 className="text-2xl font-black font-mono">Entry unavailable</h1>
          <p className="text-base-content/80 mt-2">
            This {config.singular.toLowerCase()} entry is unavailable at Volume {selectedVolume}.
          </p>
          <Link to={config.route} className="link text-primary font-mono inline-block mt-4">
            Return to {config.title}
          </Link>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <main className="container mx-auto px-3 sm:px-6">
        <Link to={config.route} className="link text-primary font-mono inline-block mb-6">
          Back to {config.title}
        </Link>

        <h1 className="text-3xl sm:text-5xl font-black font-mono tracking-tight border-b border-base-content/30 pb-4 mb-6">
          {item.name}
        </h1>

        {/* //kept entry details beside the article without boxing in the prose */}
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <aside className="order-first lg:order-last space-y-4">
            {item.image && (
              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
                decoding="async"
                className="block w-full max-w-40 lg:max-w-full h-auto"
              />
            )}

            <dl className="divide-y divide-base-content/20 border-y border-base-content/20 text-sm">
              <div className="flex justify-between gap-3 py-2">
                <dt className="text-base-content/70">Category</dt>
                <dd className="text-right">{item.label}</dd>
              </div>
              <div className="flex justify-between gap-3 py-2">
                <dt className="text-base-content/70">Introduced in</dt>
                <dd className="text-right">Volume {item.introducedInVolume}</dd>
              </div>
            </dl>

            {externalReferences.length > 0 && (
              <section>
                <h2 className="font-bold mb-2">External references</h2>
                <ul className="space-y-2">
                  {externalReferences.map((reference) => (
                    <li key={reference.href}>
                      <a
                        href={reference.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link text-primary text-sm"
                      >
                        {reference.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </aside>

          <article className="min-w-0">
            <MarkdownRenderer
              content={item.content}
              references={references}
              currentPath={currentPath}
            />
          </article>
        </div>
      </main>
    </div>
  );
}

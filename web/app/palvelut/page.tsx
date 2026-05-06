import Link from 'next/link';
import {
  getEntityAttributes,
  strapiFetch,
  type Page,
  type Product,
  type ServiceItem,
  type StrapiCollectionResponse,
} from '../../lib/strapi';

async function getPage(slug: string) {
  return await strapiFetch<StrapiCollectionResponse<Page>>(
    `/api/pages?filters[slug][$eq]=${encodeURIComponent(slug)}&pagination[pageSize]=1`
  );
}

async function getServiceItems(serviceType: 'huolto' | 'entisointi') {
  return await strapiFetch<StrapiCollectionResponse<ServiceItem>>(
    `/api/service-items?filters[serviceType][$eq]=${encodeURIComponent(serviceType)}&pagination[pageSize]=9&sort=publishedAt:desc`
  );
}

async function getProducts() {
  return await strapiFetch<StrapiCollectionResponse<Product>>(
    '/api/products?pagination[pageSize]=9&sort=publishedAt:desc'
  );
}

export default async function ServicesPage() {
  const [pageRes, huoltoRes, entisointiRes, productsRes] = await Promise.all([
    getPage('palvelut'),
    getServiceItems('huolto'),
    getServiceItems('entisointi'),
    getProducts(),
  ]);

  const page = pageRes.data[0] ? getEntityAttributes(pageRes.data[0]) : undefined;

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-6">
      {/* Title strip */}
      <div className="border border-black bg-zinc-300 px-6 py-4">
        <h1 className="text-base font-semibold text-black">
          {page?.title ?? 'Palvelut'}
        </h1>
      </div>

      {/* Intro big block */}
      <div className="mt-4 border border-black bg-white p-6">
        <p className="whitespace-pre-line text-sm text-black">{page?.content ?? ''}</p>
      </div>

      {/* Huolto */}
      <section id="huolto" className="mt-6">
        <div className="border border-black bg-zinc-300 px-6 py-4">
          <h2 className="text-sm font-semibold text-black">Huoltopalvelut</h2>
        </div>
        <div className="border border-t-0 border-black bg-white p-6">
          <div className="grid gap-4 md:grid-cols-3">
            {huoltoRes.data.slice(0, 3).map((item) => {
              const attrs = getEntityAttributes(item);
              if (!attrs.slug) return null;
              return (
                <Link
                  key={item.id}
                  href={`/palvelut/huolto/${attrs.slug}`}
                  className="border border-black bg-zinc-200 hover:bg-zinc-100"
                >
                  <div className="h-24 border-b border-black bg-zinc-300" />
                  <div className="p-4">
                    <div className="text-sm font-semibold text-black">
                      {attrs.title}
                    </div>
                    <div className="mt-2 text-xs text-black/80">
                      {attrs.price ?? ''}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Myynti */}
      <section id="myynti" className="mt-6">
        <div className="border border-black bg-zinc-300 px-6 py-4">
          <h2 className="text-sm font-semibold text-black">Myytävät kirjoituskoneet</h2>
        </div>
        <div className="border border-t-0 border-black bg-white p-6">
          <div className="grid gap-4 md:grid-cols-3">
            {productsRes.data.slice(0, 3).map((p) => {
              const attrs = getEntityAttributes(p);
              if (!attrs.slug) return null;
              return (
                <Link
                  key={p.id}
                  href={`/products/${attrs.slug}`}
                  className="border border-black bg-zinc-200 hover:bg-zinc-100"
                >
                  <div className="h-24 border-b border-black bg-zinc-300" />
                  <div className="p-4">
                    <div className="text-sm font-semibold text-black">{attrs.name}</div>
                    <div className="mt-2 text-xs text-black/80">
                      {Number(attrs.price).toFixed(0)} {attrs.currency}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Entisöinti */}
      <section id="entisointi" className="mt-6">
        <div className="border border-black bg-zinc-300 px-6 py-4">
          <h2 className="text-sm font-semibold text-black">Entisöintipalvelut</h2>
        </div>
        <div className="border border-t-0 border-black bg-white p-6">
          <div className="grid gap-4 md:grid-cols-3">
            {entisointiRes.data.slice(0, 3).map((item) => {
              const attrs = getEntityAttributes(item);
              if (!attrs.slug) return null;
              return (
                <Link
                  key={item.id}
                  href={`/palvelut/entisointi/${attrs.slug}`}
                  className="border border-black bg-zinc-200 hover:bg-zinc-100"
                >
                  <div className="h-24 border-b border-black bg-zinc-300" />
                  <div className="p-4">
                    <div className="text-sm font-semibold text-black">
                      {attrs.title}
                    </div>
                    <div className="mt-2 text-xs text-black/80">
                      {attrs.price ?? ''}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}


import {
  getEntityAttributes,
  strapiFetch,
  type Page,
  type StoreInfo,
  type StrapiCollectionResponse,
  type StrapiSingleResponse,
} from '../../lib/strapi';

async function getPage(slug: string) {
  return await strapiFetch<StrapiCollectionResponse<Page>>(
    `/api/pages?filters[slug][$eq]=${encodeURIComponent(slug)}&pagination[pageSize]=1`
  );
}

async function getStoreInfo() {
  return await strapiFetch<StrapiSingleResponse<StoreInfo>>('/api/store-info');
}

export default async function ContactPage() {
  const [pageRes, storeRes] = await Promise.all([
    getPage('contact'),
    getStoreInfo(),
  ]);

  const page = pageRes.data[0]
    ? getEntityAttributes(pageRes.data[0])
    : undefined;
  const store = storeRes.data ? getEntityAttributes(storeRes.data) : undefined;

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-10">
      <h1 className="text-2xl font-semibold tracking-tight">
        {page?.title ?? 'Contact'}
      </h1>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-black/10 bg-white p-8">
          <p className="whitespace-pre-line text-zinc-800">
            {page?.content ?? 'Not found'}
          </p>
        </div>

        <div className="rounded-2xl border border-black/10 bg-white p-8">
          <div className="text-sm font-medium text-zinc-900">Store info</div>
          {store ? (
            <div className="mt-3 space-y-2 text-sm text-zinc-700">
              <div className="font-medium">{store.companyName}</div>
              <div className="whitespace-pre-line">{store.address}</div>
              {store.phone ? <div>{store.phone}</div> : null}
              {store.email ? <div>{store.email}</div> : null}
              {store.openingHours ? (
                <div className="whitespace-pre-line text-zinc-600">
                  {store.openingHours}
                </div>
              ) : null}
              {store.mapUrl ? (
                <a
                  href={store.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block underline"
                >
                  Open map
                </a>
              ) : null}
            </div>
          ) : (
            <p className="mt-3 text-sm text-zinc-600">
              Store info not found yet.
            </p>
          )}
        </div>
      </div>
    </main>
  );
}

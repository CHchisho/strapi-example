import Link from 'next/link';
import {
  getEntityAttributes,
  strapiFetch,
  type Product,
  type StrapiCollectionResponse,
  type StoreInfo,
  type StrapiSingleResponse,
} from '../lib/strapi';

async function getStoreInfo() {
  return await strapiFetch<StrapiSingleResponse<StoreInfo>>('/api/store-info');
}

async function getProducts() {
  return await strapiFetch<StrapiCollectionResponse<Product>>(
    '/api/products?pagination[pageSize]=4&sort=publishedAt:desc'
  );
}

export default async function Home() {
  const [storeInfoRes, productsRes] = await Promise.all([
    getStoreInfo(),
    getProducts(),
  ]);

  const store = storeInfoRes.data
    ? getEntityAttributes(storeInfoRes.data)
    : undefined;

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-10">
      <section className="rounded-2xl border border-black/10 bg-white p-8">
        <h1 className="text-3xl font-semibold tracking-tight">
          Typewriters for people who love mechanics
        </h1>
        <p className="mt-3 max-w-2xl text-zinc-700">
          Demo storefront powered by Strapi. Products and pages are managed in
          Strapi and rendered here with Next.js.
        </p>

        {store ? (
          <div className="mt-6 grid gap-2 text-sm text-zinc-700 sm:grid-cols-2">
            <div>
              <div className="font-medium text-zinc-900">Address</div>
              <div className="whitespace-pre-line">{store.address}</div>
            </div>
            <div>
              <div className="font-medium text-zinc-900">Contact</div>
              <div>
                {store.phone ? <div>{store.phone}</div> : null}
                {store.email ? <div>{store.email}</div> : null}
              </div>
            </div>
          </div>
        ) : (
          <p className="mt-6 text-sm text-zinc-600">
            Store info not found yet.
          </p>
        )}

        <div className="mt-8 flex gap-3">
          <Link
            href="/products"
            className="rounded-full bg-black px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-800"
          >
            Browse products
          </Link>
          <a
            href={`${process.env.NEXT_PUBLIC_STRAPI_URL ?? ''}/admin`}
            className="rounded-full border border-black/10 bg-white px-5 py-2.5 text-sm font-medium hover:bg-zinc-50"
          >
            Open Strapi admin
          </a>
        </div>
      </section>

      <section className="mt-10">
        <div className="flex items-end justify-between">
          <h2 className="text-xl font-semibold tracking-tight">Latest items</h2>
          <Link
            href="/products"
            className="text-sm text-zinc-700 hover:text-black"
          >
            View all →
          </Link>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {productsRes.data.map((p) => {
            const attrs = getEntityAttributes(p);
            if (!attrs.slug) return null;
            return (
              <Link
                key={p.id}
                href={`/products/${attrs.slug}`}
                className="rounded-xl border border-black/10 bg-white p-4 hover:border-black/20"
              >
                <div className="text-sm font-medium">{attrs.name}</div>
                <div className="mt-1 text-sm text-zinc-600">
                  {attrs.condition} · {Number(attrs.price).toFixed(0)}{' '}
                  {attrs.currency}
                </div>
                <div className="mt-3 text-xs text-zinc-500">
                  {attrs.inStock ? 'In stock' : 'Out of stock'}
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}

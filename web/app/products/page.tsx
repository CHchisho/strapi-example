import Link from 'next/link';
import {
  getEntityAttributes,
  strapiFetch,
  type Product,
  type StrapiCollectionResponse,
} from '../../lib/strapi';

async function getProducts() {
  return await strapiFetch<StrapiCollectionResponse<Product>>(
    '/api/products?pagination[pageSize]=50&sort=publishedAt:desc'
  );
}

export default async function ProductsPage() {
  const res = await getProducts();

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-10">
      <h1 className="text-2xl font-semibold tracking-tight">
        Myytävät kirjoituskoneet
      </h1>
      <p className="mt-2 text-sm text-zinc-700">
        Valikoimamme huolletuista ja toimintakuntoisista kirjoituskoneista.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {res.data.map((p) => {
          const attrs = getEntityAttributes(p);
          if (!attrs.slug) return null;
          return (
            <Link
              key={p.id}
              href={`/products/${attrs.slug}`}
              className="rounded-xl border border-black/10 bg-white p-5 hover:border-black/20"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="text-sm font-medium">{attrs.name}</div>
                <div className="text-sm text-zinc-900">
                  {Number(attrs.price).toFixed(0)} {attrs.currency}
                </div>
              </div>
              <div className="mt-2 text-xs text-zinc-600">
                {attrs.condition} · {attrs.inStock ? 'Saatavilla' : 'Loppu'}
              </div>
              {attrs.description ? (
                <div className="mt-3 line-clamp-3 text-sm text-zinc-700">
                  {attrs.description}
                </div>
              ) : null}
            </Link>
          );
        })}
      </div>
    </main>
  );
}

import Link from 'next/link';
import {
  getEntityAttributes,
  strapiFetch,
  type Product,
  type StrapiCollectionResponse,
} from '../../../lib/strapi';

type Params = {slug: string};

async function getProduct(slug: string) {
  return await strapiFetch<StrapiCollectionResponse<Product>>(
    `/api/products?filters[slug][$eq]=${encodeURIComponent(slug)}&pagination[pageSize]=1`
  );
}

export default async function ProductPage({params}: {params: Promise<Params>}) {
  const {slug} = await params;
  const res = await getProduct(slug);
  const product = res.data[0] ? getEntityAttributes(res.data[0]) : undefined;

  if (!product) {
    return (
      <main className="mx-auto w-full max-w-5xl px-6 py-10">
        <h1 className="text-xl font-semibold">Tuotetta ei löytynyt</h1>
        <Link href="/products" className="mt-4 inline-block text-sm underline">
          Takaisin listaan
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-10">
      <Link href="/products" className="text-sm text-zinc-700 hover:text-black">
        ← Takaisin
      </Link>
      <div className="mt-5 rounded-2xl border border-black/10 bg-white p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">
              {product.name}
            </h1>
            <div className="mt-2 text-sm text-zinc-600">
              {product.condition} ·{' '}
              {product.inStock ? 'Saatavilla' : 'Loppu'}
            </div>
          </div>
          <div className="text-lg font-semibold">
            {Number(product.price).toFixed(0)} {product.currency}
          </div>
        </div>
        {product.description ? (
          <p className="mt-6 max-w-2xl whitespace-pre-line text-zinc-800">
            {product.description}
          </p>
        ) : null}
      </div>
    </main>
  );
}

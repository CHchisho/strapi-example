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
    <main className="mx-auto w-full max-w-5xl px-6 py-6">
      {/* Hero block */}
      <section className="border border-black bg-zinc-300 p-6">
        <h1 className="text-xl font-semibold tracking-tight text-black">
          Kirjoituskonekauppa, Pärnänen &amp; Pojat
        </h1>
        <div className="mt-4 border border-black bg-zinc-200 p-6">
          <p className="whitespace-pre-line text-sm text-black">
            Tervetuloa Kirjoituskonekauppaan – paikkaan, jossa perinteinen
            kirjoittaminen herää eloon!
            {'\n\n'}
            Olemme erikoistuneet kirjoituskoneiden huoltoon, myyntiin ja
            entisöintiin, ja meiltä löydät sekä huolella kunnostetut klassikot
            että asiantuntevan palvelun.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/palvelut"
              className="border border-black bg-white px-4 py-2 text-sm text-black hover:bg-zinc-50"
            >
              Palvelut
            </Link>
            <Link
              href="/products"
              className="border border-black bg-white px-4 py-2 text-sm text-black hover:bg-zinc-50"
            >
              Myynti
            </Link>
          </div>
        </div>
      </section>

      {/* Services strip with 3 cards inside */}
      <section className="mt-6 border border-black bg-zinc-300 p-6">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { href: '/palvelut#huolto', title: 'Huolto' },
            { href: '/palvelut#myynti', title: 'Myynti' },
            { href: '/palvelut#entisointi', title: 'Entisöinti' },
          ].map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="border border-black bg-white p-6 text-black hover:bg-zinc-50"
            >
              <div className="text-sm font-semibold">{c.title}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Perinteitä + yhteystiedot */}
      <section className="mt-6 border border-black bg-zinc-300 p-6">
        <div className="text-sm font-semibold text-black">
          Perinteitä ja laatua jo vuodesta 1957
        </div>
        <div className="mt-3 border border-black bg-zinc-200 p-6 text-sm text-black">
          <div className="whitespace-pre-line">
            📍 Osoite: {store?.address ?? 'Jääkärinkatu 9\n00150 Helsinki'}
          </div>
          <div className="mt-2">
            📞 Puhelin: {store?.phone ?? '09 323431267'}
          </div>
          <div className="mt-1">
            ✉️ Sähköposti: {store?.email ?? 'info@kirjoituskonekauppa.fi'}
          </div>
        </div>
      </section>

      {/* Optional: products row (kept simple) */}
      <section className="mt-6 border border-black bg-zinc-300 p-6">
        <div className="text-sm font-semibold text-black">
          Myytävät kirjoituskoneet
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {productsRes.data.slice(0, 3).map((p) => {
            const attrs = getEntityAttributes(p);
            if (!attrs.slug) return null;
            return (
              <Link
                key={p.id}
                href={`/products/${attrs.slug}`}
                className="border border-black bg-white p-6 text-black hover:bg-zinc-50"
              >
                <div className="text-sm font-semibold">{attrs.name}</div>
                <div className="mt-2 text-sm">
                  {Number(attrs.price).toFixed(0)} {attrs.currency}
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}

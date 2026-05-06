import Link from 'next/link';
import {
  getEntityAttributes,
  strapiFetch,
  type ServiceItem,
  type StrapiCollectionResponse,
} from '../../../../lib/strapi';

async function getItem(slug: string) {
  const qs =
    `/api/service-items?filters[slug][$eq]=${encodeURIComponent(slug)}` +
    `&filters[serviceType][$eq]=entisointi&pagination[pageSize]=1`;
  return await strapiFetch<StrapiCollectionResponse<ServiceItem>>(qs);
}

export default async function EntisointiDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const res = await getItem(slug);
  const item = res.data[0] ? getEntityAttributes(res.data[0]) : undefined;

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-6">
      <div className="border border-black bg-zinc-300 px-6 py-4">
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-base font-semibold text-black">
            {item?.title ?? 'Entisöinti'}
          </h1>
          <Link href="/palvelut#entisointi" className="text-sm text-black hover:underline">
            ← Takaisin
          </Link>
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div className="border border-black bg-zinc-300 p-6">
          <div className="aspect-square w-full border border-black bg-zinc-200" />
        </div>
        <div className="border border-black bg-white p-6">
          {item?.price ? (
            <div className="mb-4 border border-black bg-zinc-200 px-4 py-2 text-sm text-black">
              Hinta: {item.price}
            </div>
          ) : null}
          <p className="whitespace-pre-line text-sm text-black">
            {item?.content ?? 'Ei löytynyt.'}
          </p>
        </div>
      </div>
    </main>
  );
}


import {
  getEntityAttributes,
  strapiFetch,
  type Page,
  type StrapiCollectionResponse,
} from '../../lib/strapi';

async function getPage(slug: string) {
  return await strapiFetch<StrapiCollectionResponse<Page>>(
    `/api/pages?filters[slug][$eq]=${encodeURIComponent(slug)}&pagination[pageSize]=1`
  );
}

export default async function AboutPage() {
  const res = await getPage('about');
  const page = res.data[0] ? getEntityAttributes(res.data[0]) : undefined;

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-10">
      <h1 className="text-2xl font-semibold tracking-tight">
        {page?.title ?? 'About'}
      </h1>
      <div className="mt-4 rounded-2xl border border-black/10 bg-white p-8">
        <div className="prose max-w-none">
          <p className="whitespace-pre-line text-zinc-800">
            {page?.content ?? 'Not found'}
          </p>
        </div>
      </div>
    </main>
  );
}

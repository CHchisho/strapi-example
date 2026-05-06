export type StrapiEntity<T> = { id: number; attributes?: T } & Partial<T>;

export type StrapiCollectionResponse<T> = {
  data: Array<StrapiEntity<T>>;
  meta?: unknown;
};

export type StrapiSingleResponse<T> = {
  data: null | StrapiEntity<T>;
  meta?: unknown;
};

function getStrapiUrl() {
  const url = process.env.NEXT_PUBLIC_STRAPI_URL;
  if (!url) {
    throw new Error(
      "NEXT_PUBLIC_STRAPI_URL is not set. Create .env.local (see .env.local.example)."
    );
  }
  return url.replace(/\/$/, "");
}

export async function strapiFetch<T>(path: string) {
  const base = getStrapiUrl();
  const res = await fetch(`${base}${path}`, {
    next: { revalidate: 10 },
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Strapi request failed (${res.status}): ${text}`);
  }
  return (await res.json()) as T;
}

export function getEntityAttributes<T>(entity: StrapiEntity<T>): T {
  return (entity.attributes ?? entity) as T;
}

export type Product = {
  name: string;
  slug: string;
  description?: string | null;
  price: number;
  currency: "EUR";
  condition: "new" | "used" | "refurbished";
  inStock: boolean;
};

export type ProductCategory = {
  name: string;
  slug: string;
  description?: string | null;
};

export type Brand = {
  name: string;
  slug: string;
  country?: string | null;
};

export type Page = {
  title: string;
  slug: string;
  content?: string | null;
  seoDescription?: string | null;
};

export type StoreInfo = {
  companyName: string;
  address: string;
  phone?: string | null;
  email?: string | null;
  openingHours?: string | null;
  mapUrl?: string | null;
};

export type ServiceItem = {
  title: string;
  slug: string;
  serviceType: 'huolto' | 'entisointi';
  excerpt?: string | null;
  content?: string | null;
  price?: string | null;
};


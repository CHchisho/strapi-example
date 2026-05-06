import type { Core } from '@strapi/strapi';

function slugify(input: string) {
  return input
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export default {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    const ensurePublicPermissions = async (actions: string[]) => {
      const publicRole = await strapi.db
        .query('plugin::users-permissions.role')
        .findOne({ where: { type: 'public' } });

      if (!publicRole) return;

      for (const action of actions) {
        const existing = await strapi.db
          .query('plugin::users-permissions.permission')
          .findOne({ where: { role: publicRole.id, action } });

        if (existing) {
          if (!existing.enabled) {
            await strapi.db
              .query('plugin::users-permissions.permission')
              .update({ where: { id: existing.id }, data: { enabled: true } });
          }
          continue;
        }

        await strapi.db.query('plugin::users-permissions.permission').create({
          data: {
            action,
            role: publicRole.id,
            enabled: true,
          },
        });
      }
    };

    await ensurePublicPermissions([
      'api::product.product.find',
      'api::product.product.findOne',
      'api::brand.brand.find',
      'api::brand.brand.findOne',
      'api::product-category.product-category.find',
      'api::product-category.product-category.findOne',
      'api::page.page.find',
      'api::page.page.findOne',
      'api::store-info.store-info.find',
      'api::service-item.service-item.find',
      'api::service-item.service-item.findOne',
    ]);

    const existingProducts = await strapi.entityService.findMany('api::product.product', {
      limit: 1,
    });

    if (Array.isArray(existingProducts) && existingProducts.length > 0) return;

    const [brandOlivetti, brandErika] = await Promise.all([
      strapi.entityService.create('api::brand.brand', {
        data: {
          name: 'Olivetti',
          slug: 'olivetti',
          country: 'Italy',
          publishedAt: new Date(),
        },
      }),
      strapi.entityService.create('api::brand.brand', {
        data: {
          name: 'Erika',
          slug: 'erika',
          country: 'Germany',
          publishedAt: new Date(),
        },
      }),
    ]);

    const [catPortable, catOffice, catCollectible] = await Promise.all([
      strapi.entityService.create('api::product-category.product-category', {
        data: {
          name: 'Portable',
          slug: 'portable',
          description: 'Compact typewriters for travel and small desks.',
          publishedAt: new Date(),
        },
      }),
      strapi.entityService.create('api::product-category.product-category', {
        data: {
          name: 'Office',
          slug: 'office',
          description: 'Reliable office machines for everyday work.',
          publishedAt: new Date(),
        },
      }),
      strapi.entityService.create('api::product-category.product-category', {
        data: {
          name: 'Collectible',
          slug: 'collectible',
          description: 'Vintage and rare models for collectors.',
          publishedAt: new Date(),
        },
      }),
    ]);

    await Promise.all([
      strapi.entityService.create('api::store-info.store-info', {
        data: {
          companyName: 'Kirjoituskonekauppa Pärnänen & Pojat',
          address: 'Esimerkkikatu 1, 00100 Helsinki, Finland',
          phone: '+358 40 123 4567',
          email: 'info@parnanen-pojat.example',
          openingHours: 'Mon–Fri 10:00–18:00\nSat 11:00–15:00\nSun closed',
          mapUrl: 'https://maps.google.com',
        },
      }),
      strapi.entityService.create('api::page.page', {
        data: {
          title: 'About',
          slug: 'about',
          content:
            'Pärnänen & Pojat is a small family-run typewriter shop. We restore and sell classic machines, and we love good mechanics.',
          seoDescription: 'About Kirjoituskonekauppa Pärnänen & Pojat',
          publishedAt: new Date(),
        },
      }),
      strapi.entityService.create('api::page.page', {
        data: {
          title: 'Contact',
          slug: 'contact',
          content:
            'You can reach us by phone or email. We are happy to help you choose a machine and arrange delivery.',
          seoDescription: 'Contact Kirjoituskonekauppa Pärnänen & Pojat',
          publishedAt: new Date(),
        },
      }),
    ]);

    const demoProducts = [
      {
        name: 'Olivetti Lettera 32 (restored)',
        price: 249.0,
        condition: 'refurbished' as const,
        inStock: true,
        description:
          'A classic portable typewriter, cleaned and tuned. Great for writers who want a light, reliable machine.',
        brand: brandOlivetti.id,
        category: catPortable.id,
      },
      {
        name: 'Erika Model 10 (vintage)',
        price: 199.0,
        condition: 'used' as const,
        inStock: true,
        description: 'Smooth action, solid build. A great entry into vintage typewriters.',
        brand: brandErika.id,
        category: catOffice.id,
      },
      {
        name: 'Olivetti Studio 44',
        price: 299.0,
        condition: 'used' as const,
        inStock: false,
        description:
          'Heavy-duty office machine with a satisfying keystroke. Currently awaiting a new ribbon.',
        brand: brandOlivetti.id,
        category: catOffice.id,
      },
      {
        name: 'Erika “Collector Edition” (limited)',
        price: 450.0,
        condition: 'used' as const,
        inStock: true,
        description: 'Rare styling and excellent feel. For collectors and enthusiasts.',
        brand: brandErika.id,
        category: catCollectible.id,
      },
    ];

    await Promise.all(
      demoProducts.map((p) =>
        strapi.entityService.create('api::product.product', {
          data: {
            ...p,
            slug: slugify(p.name),
            publishedAt: new Date(),
            brand: p.brand,
            category: p.category,
          },
        })
      )
    );
  },
};

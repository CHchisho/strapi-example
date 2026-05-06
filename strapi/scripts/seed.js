'use strict';

/**
 * Project seed: Kirjoituskonekauppa, Pärnänen & Pojat
 *
 * Seeds:
 * - store-info (single type)
 * - pages (home/services/about/contact)
 * - products (3 items for sale)
 * - service-items (huolto + entisointi)
 *
 * Note: This file is intentionally idempotent only for the "first run" case
 * (matching the template behaviour). To reseed, clear the database.
 */

async function seedExampleApp() {
  const shouldImportSeedData = await isFirstRun();

  if (shouldImportSeedData) {
    try {
      console.log('Seeding project data...');
      await importSeedData();
      console.log('Ready to go');
    } catch (error) {
      console.log('Could not import seed data');
      console.error(error);
    }
  } else {
    console.log(
      'Seed data has already been imported. We cannot reimport unless you clear your database first.'
    );
  }
}

async function isFirstRun() {
  const pluginStore = strapi.store({
    environment: strapi.config.environment,
    type: 'type',
    name: 'setup',
  });
  const initHasRun = await pluginStore.get({ key: 'initHasRun' });
  await pluginStore.set({ key: 'initHasRun', value: true });
  return !initHasRun;
}

async function setPublicPermissions(newPermissions) {
  // Find the ID of the public role
  const publicRole = await strapi.query('plugin::users-permissions.role').findOne({
    where: {
      type: 'public',
    },
  });

  // Create the new permissions and link them to the public role
  const allPermissionsToCreate = [];
  Object.keys(newPermissions).map((controller) => {
    const actions = newPermissions[controller];
    const permissionsToCreate = actions.map((action) => {
      return strapi.query('plugin::users-permissions.permission').create({
        data: {
          action: `api::${controller}.${controller}.${action}`,
          role: publicRole.id,
        },
      });
    });
    allPermissionsToCreate.push(...permissionsToCreate);
  });
  await Promise.all(allPermissionsToCreate);
}

async function createEntry({ model, entry }) {
  try {
    // Actually create the entry in Strapi
    await strapi.documents(`api::${model}.${model}`).create({
      data: entry,
    });
  } catch (error) {
    console.error({ model, entry, error });
  }
}

function now() {
  return Date.now();
}

async function importSeedData() {
  // Allow read of application content types
  await setPublicPermissions({
    page: ['find', 'findOne'],
    product: ['find', 'findOne'],
    'service-item': ['find', 'findOne'],
    'store-info': ['find'],
  });

  await createEntry({
    model: 'store-info',
    entry: {
      companyName: 'Kirjoituskonekauppa, Pärnänen & Pojat',
      address: 'Jääkärinkatu 9\n00150 Helsinki',
      phone: '09 323431267',
      email: 'info@kirjoituskonekauppa.fi',
    },
  });

  // Pages
  await createEntry({
    model: 'page',
    entry: {
      title: 'Etusivu',
      slug: 'home',
      content:
        'Tervetuloa Kirjoituskonekauppaan – paikkaan, jossa perinteinen kirjoittaminen herää eloon!\n\n' +
        'Olemme erikoistuneet kirjoituskoneiden huoltoon, myyntiin ja entisöintiin, ja meiltä löydät sekä huolella kunnostetut klassikot että asiantuntevan palvelun. Olipa kyseessä vanhan koneen korjaus, varaosien hankinta tai täysin entisöity mestariteos, me autamme sinua löytämään juuri sen, mitä tarvitset.\n\n' +
        'Perinteitä ja laatua jo vuodesta 1957',
      publishedAt: now(),
      seoDescription: 'Kirjoituskonekauppa, Pärnänen & Pojat – huolto, myynti ja entisöinti.',
    },
  });

  await createEntry({
    model: 'page',
    entry: {
      title: 'Palvelut',
      slug: 'palvelut',
      content:
        'Kirjoituskonekauppa, Pärnänen & Pojat tarjoaa asiantuntevaa palvelua kaikenlaisiin kirjoituskoneisiin. Olipa kyseessä vanhan suosikin huolto, uuden koneen hankinta tai arvokkaan klassikon entisöinti, meiltä saat asiantuntevaa apua ja laadukasta käsityötä.',
      publishedAt: now(),
      seoDescription: 'Huolto-, myynti- ja entisöintipalvelut kirjoituskoneille.',
    },
  });

  await createEntry({
    model: 'page',
    entry: {
      title: 'Tietoa meistä',
      slug: 'about',
      content:
        'Kirjoituskonekauppa, Pärnänen & Pojat sai alkunsa vuonna 1957, kun Arvo Pärnänen perusti pienen verstaan vanhojen kirjoituskoneiden huoltamiseen.\n\n' +
        'Vuosien saatossa yritys kasvoi ja siirtyi seuraaville sukupolville, mutta rakkaus mekaanisiin kirjoituskoneisiin on pysynyt muuttumattomana. Nykyään jatkamme perinnettä, tarjoten asiakkaillemme laadukkaita koneita ja ensiluokkaista palvelua.\n\n' +
        'Tule käymään liikkeessämme tai ota yhteyttä – autamme mielellämme!',
      publishedAt: now(),
      seoDescription: 'Perheyritys ja perinteitä vuodesta 1957.',
    },
  });

  await createEntry({
    model: 'page',
    entry: {
      title: 'Yhteystiedot',
      slug: 'contact',
      content:
        'Tule käymään liikkeessämme tai ota yhteyttä – autamme mielellämme!\n\n' +
        '📍 Osoite: Jääkärinkatu 9, 00150 Helsinki\n' +
        '📞 Puhelin: 09 323431267\n' +
        '✉️ Sähköposti: info@kirjoituskonekauppa.fi',
      publishedAt: now(),
      seoDescription: 'Kirjoituskonekauppa, Pärnänen & Pojat – yhteystiedot.',
    },
  });

  // Products for sale (Myytävät kirjoituskoneet)
  await createEntry({
    model: 'product',
    entry: {
      name: 'Olympia SM3 (1957) – tyylikäs klassikko',
      slug: 'olympia-sm3-1957',
      description:
        'Olympia SM3 on saksalaisen insinööritaidon mestariteos – kestävä, tarkka ja tyylikäs.\n\n' +
        '🔹 Mekaaninen kannettava kirjoituskone\n' +
        '🔹 Täysin huollettu ja toimintavalmis\n' +
        '🔹 Mukana alkuperäinen kantolaukku\n\n' +
        '✅ Kenelle? Kirjoittajille, jotka arvostavat mekaanisen kirjoituskoneen täsmällisyyttä ja kestävyyttä.',
      price: 249,
      currency: 'EUR',
      condition: 'refurbished',
      inStock: true,
      publishedAt: now(),
    },
  });

  await createEntry({
    model: 'product',
    entry: {
      name: 'Underwood Noiseless 77 (1940) – hiljaisempi kirjoituskokemus',
      slug: 'underwood-noiseless-77-1940',
      description:
        'Underwood Noiseless 77 on suunniteltu pehmeämpään ja hiljaisempaan kirjoittamiseen.\n\n' +
        '🔹 Elegantti 1940-luvun klassikko\n' +
        '🔹 Entisöity ulkoasu ja täysin toimiva mekanismi\n' +
        '🔹 Mustenauha valmiiksi asennettuna\n\n' +
        '✅ Kenelle? Vintage-harrastajille ja kirjoittajille, jotka haluavat sulavan ja hiljaisen kirjoitustuntuman.',
      price: 329,
      currency: 'EUR',
      condition: 'refurbished',
      inStock: true,
      publishedAt: now(),
    },
  });

  await createEntry({
    model: 'product',
    entry: {
      name: 'Remington Portable Model 5 (1936) – matkakirjoittajan valinta',
      slug: 'remington-portable-model-5-1936',
      description:
        'Kevyt ja kompakti Remington Portable Model 5 on täydellinen kone mukaan matkoille tai pienille työpöydille.\n\n' +
        '🔹 Helposti kannettava ja kevyt\n' +
        '🔹 Kunnostettu alkuperäinen maalipinta ja näppäimet\n' +
        '🔹 Mukana suojakansi ja käyttöohje\n\n' +
        '✅ Kenelle? Kirjailijoille, matkailijoille ja kaikille, jotka haluavat kannettavan vintage-kirjoituskoneen.',
      price: 279,
      currency: 'EUR',
      condition: 'refurbished',
      inStock: true,
      publishedAt: now(),
    },
  });

  // Huolto (service items)
  await createEntry({
    model: 'service-item',
    entry: {
      title: 'Perushuolto – sujuvaa kirjoittamista varten',
      slug: 'perushuolto',
      serviceType: 'huolto',
      excerpt: 'Perushuolto palauttaa koneen sujuvan käyttötuntuman ja pidentää sen käyttöikää.',
      content:
        'Ajan myötä pöly, lika ja vanhentunut voiteluaine voivat hidastaa kirjoituskoneen toimintaa. Perushuolto palauttaa koneen sujuvan käyttötuntuman ja pidentää sen käyttöikää.\n\n' +
        '🔹 Mekaanisten osien puhdistus ja voitelu\n' +
        '🔹 Näppäinten herkkyyden ja toimivuuden tarkistus\n' +
        '🔹 Telan ja syöttörullien kuntoarviointi\n' +
        '🔹 Mustenauhan tarkistus ja vaihto tarvittaessa\n\n' +
        '✅ Suositus: kerran vuodessa aktiivisessa käytössä oleville koneille.',
      price: '79 € (sisältää työn ja perusmateriaalit)',
      publishedAt: now(),
    },
  });

  await createEntry({
    model: 'service-item',
    entry: {
      title: 'Näppäin- ja mekanismikorjaus – kun koneesi jumittaa',
      slug: 'nappain-ja-mekanismikorjaus',
      serviceType: 'huolto',
      excerpt: 'Korjaamme jumittavat näppäimet ja palautamme koneen toimintakuntoon.',
      content:
        'Toimimattomat tai jumittavat näppäimet voivat tehdä kirjoittamisesta hankalaa. Me selvitämme ongelman ja korjaamme koneen alkuperäiseen toimintakuntoonsa.\n\n' +
        '🔹 Yksittäisten näppäinten ja varsien huolto\n' +
        '🔹 Mekanismien puhdistus ja herkistys\n' +
        '🔹 Kuluneiden tai jumittuneiden osien korjaus tai vaihto\n\n' +
        '✅ Suositus: kun kirjoituskoneen näppäimet eivät toimi kunnolla tai painallukset eivät rekisteröidy.',
      price: 'alk. 49 € / näppäin (lopullinen hinta määräytyy työn laajuuden mukaan)',
      publishedAt: now(),
    },
  });

  await createEntry({
    model: 'service-item',
    entry: {
      title: 'Tela ja paperinsyöttö – kun paperi ei rullaa oikein',
      slug: 'tela-ja-paperinsyotto',
      serviceType: 'huolto',
      excerpt: 'Huollamme telan ja paperinsyötön, jotta kirjoittaminen sujuu.',
      content:
        'Paperinsyötön ongelmat voivat johtua kuluneesta telasta tai kovettuneista syöttörullista. Vaihdamme tai huollamme osat, jotta kirjoittaminen sujuu ilman turhaa vaivaa.\n\n' +
        '🔹 Telan ja syöttörullien puhdistus tai vaihto\n' +
        '🔹 Paperinsyöttömekanismin säätö ja testaus\n' +
        '🔹 Kirjoitusjäljen tasaus ja hienosäätö\n\n' +
        '✅ Suositus: jos paperi syöttyy vinoon, takeltelee tai muste ei tartu tasaisesti.',
      price: 'alk. 99 € (sisältää perushuollon ja tarvittavat osat)',
      publishedAt: now(),
    },
  });

  // Entisöinti (service items)
  await createEntry({
    model: 'service-item',
    entry: {
      title: 'Royal Model 10 (1928) – täydellinen kunnostus',
      slug: 'royal-model-10-1928',
      serviceType: 'entisointi',
      excerpt: 'Täydellinen entisöinti: purku, kunnostus ja viimeistely.',
      content:
        'Tämä yli 90-vuotias Royal Model 10 saapui meille ajan patinoimana, mutta huolellisen entisöinnin jälkeen se toimii jälleen kuin uusi.\n\n' +
        '🔹 Koneiston täydellinen purku, puhdistus ja voitelu\n' +
        '🔹 Kuluneiden näppäinten ja mekanismien korjaus\n' +
        '🔹 Maalipinnan entisöinti ja kromiosien kiillotus\n' +
        '🔹 Uusi mustenauha ja säädetty kirjoitusjälki\n\n' +
        '✅ Kenelle? Perintökalleuksien ja arvokkaiden vintage-kirjoituskoneiden omistajille, jotka haluavat säilyttää historiaa.',
      price: 'alk. 499 € (lopullinen hinta määräytyy työn laajuuden mukaan)',
      publishedAt: now(),
    },
  });

  await createEntry({
    model: 'service-item',
    entry: {
      title: 'Erika Model S (1950) – kosmeettinen kunnostus',
      slug: 'erika-model-s-1950',
      serviceType: 'entisointi',
      excerpt: 'Kosmeettinen kunnostus: ulkoasun ehostus ja säätö.',
      content:
        'Tämä saksalainen matkamalli tarvitsi ennen kaikkea ulkoisen päivityksen, jotta se loistaisi jälleen työpöydällä.\n\n' +
        '🔹 Pintojen huolellinen puhdistus ja kiillotus\n' +
        '🔹 Uusien näppäinmerkintöjen maalaus\n' +
        '🔹 Kuluneiden osien vaihto (paperitelan uusiminen)\n' +
        '🔹 Näppäimistön herkkyyden säätö ja voitelu\n\n' +
        '✅ Kenelle? Käyttäjille, jotka haluavat ulkoisesti kauniin ja täysin toimivan kirjoituskoneen ilman täydellistä mekanismiuudistusta.',
      price: 'alk. 299 €',
      publishedAt: now(),
    },
  });

  await createEntry({
    model: 'service-item',
    entry: {
      title: 'Remington Standard No. 12 (1933) – historiallinen entisöinti',
      slug: 'remington-standard-no-12-1933',
      serviceType: 'entisointi',
      excerpt: 'Historiallinen entisöinti kadonneista osista maalaukseen.',
      content:
        'Tämä Remington oli vuosikymmeniä varastossa ja saapui meille täysin toimimattomana. Entisöimme sen alkuperäistä tyyliä kunnioittaen.\n\n' +
        '🔹 Kaikkien osien purkaminen ja perusteellinen kunnostus\n' +
        '🔹 Kadonneiden osien valmistus ja asennus\n' +
        '🔹 Koneiston ja paperinsyötön täysi säätö\n' +
        '🔹 Historiallinen maalaus ja logojen käsin viimeistely\n\n' +
        '✅ Kenelle? Keräilijöille ja vintage-harrastajille, jotka haluavat kirjoituskoneen alkuperäisessä kunnossa sekä käyttöön että näyttelyesineeksi.',
      price: 'alk. 799 €',
      publishedAt: now(),
    },
  });
}

async function main() {
  const { createStrapi, compileStrapi } = require('@strapi/strapi');

  const appContext = await compileStrapi();
  const app = await createStrapi(appContext).load();

  app.log.level = 'error';

  await seedExampleApp();
  await app.destroy();

  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

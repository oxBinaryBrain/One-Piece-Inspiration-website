import fs from 'node:fs';
import path from 'node:path';

const OUT = path.resolve('public');

const files = [
  // textures
  ['https://jjettas.com/textures/pebble.webp', 'textures/pebble.webp'],
  ['https://jjettas.com/textures/light-01.webp', 'textures/light-01.webp'],
  ['https://jjettas.com/textures/light-03.webp', 'textures/light-03.webp'],
  ['https://jjettas.com/textures/paper-grain.webp', 'textures/paper-grain.webp'],
  ['https://jjettas.com/textures/grass.webp', 'textures/grass.webp'],
  ['https://jjettas.com/footer/texture.webp', 'footer/texture.webp'],
  ['https://jjettas.com/footer/light-04.webp', 'footer/light-04.webp'],
  // hero
  ['https://jjettas.com/3d-hero/hero-portrait-mobile.webp', 'hero/hero-portrait.webp'],
  ['https://jjettas.com/svg/quotes.svg', 'svg/quotes.svg'],
  // signature moment cards
  ['https://cdn.sanity.io/images/zil8k06j/production/3f87e2e9f8ece228d78796a9d6cf13cd7bcd07b8-1036x1519.webp?w=1200&q=85&auto=format&fit=max', 'cards/hero-rookie-card.webp'],
  ['https://cdn.sanity.io/images/zil8k06j/production/03d6c9eafd4617b664182954a83c507eb40b5245-1046x1503.webp?w=1200&q=85&auto=format&fit=max', 'cards/single-season-record.webp'],
  ['https://cdn.sanity.io/images/zil8k06j/production/c2b96a5fec736475faad01463642b3b7c1885620-1036x1519.webp?w=1200&q=85&auto=format&fit=max', 'cards/the-catch.webp'],
  ['https://cdn.sanity.io/images/zil8k06j/production/7cbe65037e3972ee39b5dfb6d1a18a454d96fa2b-1039x1514.webp?w=1200&q=85&auto=format&fit=max', 'cards/offensive-player-of-the-year.webp'],
  ['https://cdn.sanity.io/images/zil8k06j/production/2accc8a2c65b6c18f8f6f49ef3c107f2b39c033d-1023x1537.webp?w=1200&q=85&auto=format&fit=max', 'cards/pro-bowl-selection.webp'],
  // partnership feature imagery
  ['https://cdn.sanity.io/images/zil8k06j/production/a57b0b7671877659ae0c57e66bc187933990b546-1228x1694.webp?w=900&q=85&auto=format&fit=max', 'partners/ua-1.webp'],
  ['https://cdn.sanity.io/images/zil8k06j/production/6f3837e025163ee3969f58504c1e95fe4c586c59-1228x1694.webp?w=900&q=85&auto=format&fit=max', 'partners/ua-2.webp'],
  ['https://jjettas.com/partners/gatorade-pair-front.webp', 'partners/gatorade-1.webp'],
  ['https://jjettas.com/partners/gatorade-pair-back.webp', 'partners/gatorade-2.webp'],
  ['https://cdn.sanity.io/images/zil8k06j/production/e27047dea6d62b0f3c470708df028751b2e18a50-2560x1936.webp?w=1200&q=85&auto=format&fit=max', 'partners/pepsi-1.webp'],
  ['https://cdn.sanity.io/images/zil8k06j/production/2c51604620a68eed0f583a35bed4b2266dd4d855-2223x1986.png?w=1200&q=85&auto=format&fit=max', 'partners/gm-1.webp'],
  ['https://jjettas.com/partners/oakley.webp', 'partners/oakley-1.webp'],
  ['https://cdn.sanity.io/images/zil8k06j/production/29faf3693f44c82175facdbea2a682c1639e9fb4-2000x1600.png?w=1200&q=85&auto=format&fit=max', 'partners/beats-1.webp'],
  // partner logos
  ['https://cdn.sanity.io/images/zil8k06j/production/9eeaff1c2111f7fa8797002445c619ad2aaa980e-480x304.png?w=512&fit=max&auto=format&q=80', 'logos/under-armour.png'],
  ['https://cdn.sanity.io/images/zil8k06j/production/b779c0a86da7ba32d550b42cd4fd176112c3e704-3840x2160.png?w=512&fit=max&auto=format&q=80', 'logos/gatorade.png'],
  ['https://cdn.sanity.io/images/zil8k06j/production/75f4f38f87df8cf9c852346a428258da840cb8e8-900x898.png?w=512&fit=max&auto=format&q=80', 'logos/pepsi.png'],
  ['https://cdn.sanity.io/images/zil8k06j/production/85d204ad561aceaa24c53a72bf7efd82d28421fd-480x408.png?w=512&fit=max&auto=format&q=80', 'logos/general-mills.png'],
  ['https://cdn.sanity.io/images/zil8k06j/production/09271aa8cb1971a8ad694ac9f7243f99f174a251-480x254.png?w=512&fit=max&auto=format&q=80', 'logos/oakley.png'],
  ['https://cdn.sanity.io/images/zil8k06j/production/678cbd2a6bb22010eadd90d55a32d0bf6295fc4a-360x361.png?w=512&fit=max&auto=format&q=80', 'logos/raising-canes.png'],
  ['https://cdn.sanity.io/images/zil8k06j/production/d56dc6fe1088b09a5a8f6158d517d26db75ed846-480x480.png?w=512&fit=max&auto=format&q=80', 'logos/beats.png'],
  ['https://cdn.sanity.io/images/zil8k06j/production/6b5c9aca7f15fb0bb3dd0c6c032d464e4f72f08a-480x211.png?w=512&fit=max&auto=format&q=80', 'logos/lowes.png'],
  ['https://cdn.sanity.io/images/zil8k06j/production/398ea5fdc827e2b9e5bf1491fa9fb47b50366336-480x121.png?w=512&fit=max&auto=format&q=80', 'logos/us-bank.png'],
  ['https://cdn.sanity.io/images/zil8k06j/production/b68d09d184687fd2ac2786b893a29432c1bf81f2-480x333.png?w=512&fit=max&auto=format&q=80', 'logos/ea-sports.png'],
  ['https://cdn.sanity.io/images/zil8k06j/production/2b3a243cc43691cb4bb9482c2d4c66e1e87c8870-776x195.png?w=512&fit=max&auto=format&q=80', 'logos/little-caesars.png'],
  ['https://cdn.sanity.io/images/zil8k06j/production/a2bf34c68c407aa7a97262b9d8f0627c411458f3-738x270.png?w=512&fit=max&auto=format&q=80', 'logos/abercrombie.png'],
  ['https://cdn.sanity.io/images/zil8k06j/production/037a2684df77cfe8a1c21eca4987b19da40d6cd9-1600x261.png?w=512&fit=max&auto=format&q=80', 'logos/sleep-number.png'],
  // foundation
  ['https://cdn.sanity.io/images/zil8k06j/production/e26ed2408b464bbc36944b18785e830a3758ea39-1440x1799.jpg?w=900&q=80&auto=format&fit=max', 'foundation/camp-1.jpg'],
  ['https://cdn.sanity.io/images/zil8k06j/production/c1eae8189fd77787cb8bcf432938f0c8c0079463-1440x1800.jpg?w=900&q=80&auto=format&fit=max', 'foundation/camp-2.jpg'],
  ['https://cdn.sanity.io/images/zil8k06j/production/23dee3e841e9d6fbdd807cdc89e2f2ca21a46eed-5472x3648.jpg?w=900&q=80&auto=format&fit=max', 'foundation/camp-3.jpg'],
  ['https://cdn.sanity.io/images/zil8k06j/production/670d95c473f2872e8700460bc598ecb8506b834b-1440x1799.jpg?w=900&q=80&auto=format&fit=max', 'foundation/camp-4.jpg'],
  ['https://cdn.sanity.io/images/zil8k06j/production/6c575444b48fe44b33c2dfe934feee8bdc35c8c0-7872x5038.jpg?w=900&q=80&auto=format&fit=max', 'foundation/camp-5.jpg'],
  // gallery
  ['https://cdn.sanity.io/images/zil8k06j/production/5c4e44bbddb8a9479222f89c94608e826245cf4c-4320x2880.jpg?w=900&q=80&auto=format&fit=max', 'gallery/g01.jpg'],
  ['https://cdn.sanity.io/images/zil8k06j/production/bf88b272bb9de88bf95f293f6541a45098134251-1208x1510.jpg?w=900&q=80&auto=format&fit=max', 'gallery/g02.jpg'],
  ['https://cdn.sanity.io/images/zil8k06j/production/fd8349d3a9f1c72af80fbf1389a92edce7701d78-1600x2400.jpg?w=900&q=80&auto=format&fit=max', 'gallery/g03.jpg'],
  ['https://cdn.sanity.io/images/zil8k06j/production/a5cd61520e3152c26eccb399353e8287fb861723-1600x2400.jpg?w=900&q=80&auto=format&fit=max', 'gallery/g04.jpg'],
  // footer
  ['https://cdn.sanity.io/images/zil8k06j/production/820d4fda57f8011ebc924d4f118cb8c0ac5e4aaa-1216x1600.webp?w=1600&fit=max&auto=format&q=85', 'footer/helmet.webp'],
  ['https://jjettas.com/on-field/cleats/cleat-gold-3d.webp', 'footer/cleat-gold.webp'],
];

let ok = 0, fail = 0;
const limit = 5;
let i = 0;
async function worker() {
  while (i < files.length) {
    const [url, rel] = files[i++];
    const dest = path.join(OUT, rel);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    try {
      const res = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0' } });
      if (!res.ok) throw new Error(res.status + ' ' + res.statusText);
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 200) throw new Error('too small: ' + buf.length);
      fs.writeFileSync(dest, buf);
      ok++;
      console.log('ok', rel, (buf.length / 1024).toFixed(0) + 'kb');
    } catch (e) {
      fail++;
      console.log('FAIL', rel, e.message);
    }
  }
}
await Promise.all(Array.from({ length: limit }, worker));
console.log({ ok, fail });

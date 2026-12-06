import { notFound } from 'next/navigation';
import { crewMembers, gallery, moments, partnerAnimeArt, sectionDescriptions, sectionTitles } from '@/lib/content';

type Photo = { image: string; label: string };
type SectionPage = { title: string; photos?: Photo[] };

const pages: Record<string, SectionPage> = {
  'on-field': {
    title: sectionTitles['on-field'],
    photos: moments.map((item) => ({ image: item.image, label: `${item.label} · ${item.stat}` })),
  },
  'off-field': {
    title: sectionTitles['off-field'],
    photos: gallery.map((item) => ({ image: item.image, label: item.caption })),
  },
  foundation: {
    title: sectionTitles.foundation,
    photos: crewMembers.map((item) => ({ image: item.image, label: `${item.name} · ${item.role}` })),
  },
  partnerships: {
    title: sectionTitles.partnerships,
    photos: Object.values(partnerAnimeArt).map((item) => ({ image: item.src, label: item.alt })),
  },
  journal: { title: sectionTitles.journal },
  inquiries: { title: sectionTitles.inquiries },
  privacy: { title: 'Privacy' },
  terms: { title: 'Terms' },
};

export function generateStaticParams() {
  return Object.keys(pages).map((section) => ({ section }));
}

export default async function Section({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  if (!Object.hasOwn(pages, section)) notFound();
  const page = pages[section];

  return (
    <main id="main" className="min-h-svh bg-ink px-6 py-16 text-bone sm:px-12">
      <div className="mx-auto max-w-6xl">
        <a href="/" className="underline">Back home</a>
        <h1 className="display mt-10 text-5xl sm:text-7xl">{page.title}</h1>
        <p className="mt-4">{sectionDescriptions[section]}</p>

        {section === 'inquiries' && (
          <p className="mt-6">
            Transponder Snail <a href="mailto:contact@example.com" className="underline">contact@example.com</a>
          </p>
        )}

        {page.photos && (
          <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {page.photos.map(({ image, label }) => (
              <li key={image}>
                <a href={image} className="block">
                  <img src={image} alt="" className="aspect-[4/5] w-full bg-smoke object-contain" loading="lazy" />
                  <span className="mt-2 block text-sm">{label}</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}

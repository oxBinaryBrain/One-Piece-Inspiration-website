import { InstagramIcon, TikTokIcon, TwitchIcon, XIcon } from './icons';

const profiles = [
  { label: 'Instagram', href: 'https://example.com/#instagram', Icon: InstagramIcon },
  { label: 'TikTok', href: 'https://example.com/#tiktok', Icon: TikTokIcon },
  { label: 'X', href: 'https://example.com/#x', Icon: XIcon },
  { label: 'Twitch', href: 'https://example.com/#twitch', Icon: TwitchIcon },
];

export function SocialLinks({ className }: { className: string }) {
  return (
    <ul className={className}>
      {profiles.map(({ label, href, Icon }) => (
        <li key={label}>
          <a href={href} target="_blank" rel="noreferrer" aria-label={`${label} placeholder`}>
            <Icon width={20} height={20} />
          </a>
        </li>
      ))}
    </ul>
  );
}

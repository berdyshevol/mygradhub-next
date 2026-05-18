'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { IconHome, IconSearch, IconBookmark } from './icons';

const tabs = [
  { key: 'home', label: 'Home', href: '/dashboard', Icon: IconHome },
  { key: 'directory', label: 'Vendors', href: '/vendors', Icon: IconSearch },
  { key: 'bookmarks', label: 'Saved', href: '/bookmarks', Icon: IconBookmark },
];

export function TabBar() {
  const pathname = usePathname();

  return (
    <nav className="mg-tabbar" aria-label="Main navigation">
      {tabs.map(({ key, label, href, Icon }) => {
        const isActive =
          key === 'home'
            ? pathname.startsWith('/dashboard')
            : pathname.startsWith(href);
        return (
          <Link
            key={key}
            href={href}
            className={`mg-tab ${isActive ? 'mg-tab--active' : ''}`}
            aria-current={isActive ? 'page' : undefined}
          >
            <Icon size={22} />
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

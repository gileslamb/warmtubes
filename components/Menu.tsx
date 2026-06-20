'use client';

import { foodGroups, LibraryItem, thumbnailUrl } from '@/data/library';

type Props = {
  profile: string;
  items: LibraryItem[];
  onPlay: (item: LibraryItem) => void;
  onSwitchProfile: () => void;
};

export default function Menu({ profile, items, onPlay, onSwitchProfile }: Props) {
  return (
    <main className="menu">
      <header className="menu-header">
        <h1 className="menu-title">Hi, {profile} 👋</h1>
        <button className="switch-btn" onClick={onSwitchProfile}>
          Switch
        </button>
      </header>

      {items.length === 0 && (
        <p className="empty">Nothing here yet — add some videos to the library.</p>
      )}

      {foodGroups.map(({ key, label }) => {
        const groupItems = items.filter((it) => it.foodGroup === key);
        if (groupItems.length === 0) return null;

        return (
          <section key={key} className="group">
            <h2 className="group-title">{label}</h2>
            <div className="card-grid">
              {groupItems.map((item) => (
                <button
                  key={item.id}
                  className="card"
                  onClick={() => onPlay(item)}
                  aria-label={`Play ${item.title}`}
                >
                  {/* Plain <img>: thumbnails are a fixed external host, no API key. */}
                  <img
                    className="card-thumb"
                    src={thumbnailUrl(item.id)}
                    alt=""
                    loading="lazy"
                  />
                  <span className="card-title">{item.title}</span>
                </button>
              ))}
            </div>
          </section>
        );
      })}
    </main>
  );
}

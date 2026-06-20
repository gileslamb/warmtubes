'use client';

import { useMemo, useState } from 'react';
import { library, LibraryItem } from '@/data/library';
import { profiles } from '@/data/profiles';
import ProfilePicker from '@/components/ProfilePicker';
import Menu from '@/components/Menu';
import Player from '@/components/Player';

export default function Home() {
  const [profile, setProfile] = useState<string | null>(null);
  const [playing, setPlaying] = useState<LibraryItem | null>(null);

  // The finite menu for the chosen profile. No search, no pagination.
  const items = useMemo(() => {
    if (!profile) return [];
    return library.filter((item) => item.profiles.includes(profile));
  }, [profile]);

  if (!profile) {
    return <ProfilePicker profiles={profiles} onPick={setProfile} />;
  }

  if (playing) {
    return <Player item={playing} onBack={() => setPlaying(null)} />;
  }

  return (
    <Menu
      profile={profile}
      items={items}
      onPlay={setPlaying}
      onSwitchProfile={() => setProfile(null)}
    />
  );
}

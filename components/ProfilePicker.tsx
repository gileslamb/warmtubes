'use client';

type Props = {
  profiles: string[];
  onPick: (profile: string) => void;
};

export default function ProfilePicker({ profiles, onPick }: Props) {
  return (
    <main className="picker">
      <div className="wordmark">
        <span aria-hidden>📺</span>
        <span>
          Warm <span className="glow">Tubes</span>
        </span>
      </div>

      <p className="picker-prompt">Who's watching?</p>

      <div className="profile-row">
        {profiles.map((name) => (
          <button
            key={name}
            className="profile-btn"
            onClick={() => onPick(name)}
            aria-label={`Choose ${name}`}
          >
            <span className="profile-avatar" aria-hidden>
              {name.charAt(0).toUpperCase()}
            </span>
            <span className="profile-name">{name}</span>
          </button>
        ))}
      </div>
    </main>
  );
}

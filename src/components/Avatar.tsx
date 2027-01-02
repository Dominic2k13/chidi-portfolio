import { profile } from '../content/profile';

/** The profile photo, or initials until one is set in content/profile.ts. */
export default function Avatar() {
  return profile.photo ? (
    <img className="avatar" src={profile.photo} alt="" width="44" height="44" />
  ) : (
    <span className="avatar" aria-hidden="true">{profile.initials}</span>
  );
}

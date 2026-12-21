import WaAvatar from '@awesome.me/webawesome/dist/react/avatar/index.js';

export interface AvatarProps
  extends Omit<React.ComponentProps<typeof WaAvatar>, 'image'> {
  /** Image URL; the initials of `name` show when there is none. */
  image?: string | null;
  /** Who or what the avatar stands for; also its accessible label. */
  name: string;
}

/** Up to two initials: first and last word ("Open Mapping Hub" → "OH"). */
export function initialsOf(name: string): string {
  const words = name
    .trim()
    .split(/[\s@._-]+/)
    .filter(Boolean);
  if (words.length === 0) return '';
  const first = words[0][0];
  const last = words.length > 1 ? words[words.length - 1][0] : '';
  return `${first}${last}`.toUpperCase();
}

function Avatar({ image, name, ...props }: AvatarProps) {
  return (
    <WaAvatar
      image={image || undefined}
      initials={initialsOf(name)}
      label={name}
      {...props}
    />
  );
}

export default Avatar;

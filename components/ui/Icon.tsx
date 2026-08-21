import { IONICON_PATHS } from '@/lib/ionicons';

interface IconProps {
  /** Ionicons name, e.g. "home-outline" — see lib/ionicons.ts for the full set. */
  name: string;
  className?: string;
  /** Explicit pixel size. Defaults to 1em so the icon follows the surrounding font-size. */
  size?: number;
}

/**
 * Renders an Ionicons glyph by name (see lib/ionicons.ts for the full set).
 * Outline and sharp variants are stroke-drawn; filled variants use the current color.
 * Color follows `currentColor`, so Tailwind text-* classes style it like the old emoji.
 */
export default function Icon({ name, className, size }: IconProps) {
  const markup = IONICON_PATHS[name];
  if (!markup) return null;

  const outline = name.endsWith('-outline') || name.endsWith('-sharp');

  return (
    <svg
      viewBox="0 0 512 512"
      width={size ?? '1em'}
      height={size ?? '1em'}
      className={className}
      style={size ? { width: size, height: size } : undefined}
      fill={outline ? 'none' : 'currentColor'}
      stroke={outline ? 'currentColor' : 'none'}
      strokeWidth={outline ? 32 : undefined}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}

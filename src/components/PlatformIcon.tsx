import { Apple, Globe, Smartphone, type LucideIcon } from 'lucide-react';
import { platformLabel, type Platform } from '@/lib/platform';

export const PLATFORM_ICONS: Record<Platform, LucideIcon> = { ios: Apple, android: Smartphone, web: Globe };

export function PlatformIcon({ platform }: { platform: Platform }) {
  const Icon = PLATFORM_ICONS[platform];
  if (!Icon) return null;
  return <Icon size={16} className="text-text-secondary shrink-0" aria-label={platformLabel(platform)} />;
}

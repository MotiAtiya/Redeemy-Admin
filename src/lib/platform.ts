/** Where the app runs: the phone apps, or the website. */
export type Platform = 'ios' | 'android' | 'web';

const LABELS: Record<Platform, string> = { ios: 'iOS', android: 'Android', web: 'Web' };

export function platformLabel(platform: Platform): string {
  return LABELS[platform] ?? platform;
}

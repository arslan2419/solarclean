import { router } from 'expo-router';

/** Prefer stack back; otherwise fall back to a safe list route. */
export function goBackOr(fallbackHref: string) {
  if (router.canGoBack()) {
    router.back();
    return;
  }
  router.replace(fallbackHref as never);
}

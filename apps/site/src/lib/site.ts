// Single source of truth for site-wide constants. Keeping URLs here avoids
// hardcoding them across pages, metadata, sitemap, and JSON-LD.

export const SITE_URL = 'https://alicebtc.com';
export const APP_URL = 'https://app.alicebtc.com';
export const WALLET_URL = 'https://wallet.alicebtc.com';
// The same wallet on Mutinynet, a test network with worthless coins: the place
// to try it without risking anything.
export const WALLET_MUTINYNET_URL = 'https://mutinynet.alicebtc.com';
// Alice Wallet has its own repository and numbering since 2026-10-24; the
// web wallets above are served from it.
export const WALLET_SOURCE_URL = 'https://github.com/alice-btc/alice-wallet';
// The blind proxy. The pricing page quotes satoshi prices from its public
// /billing/plans endpoint, the same one the app checks out against, so the
// site can never advertise a different figure than the invoice asks for.
export const PROXY_URL = 'https://proxy.alicebtc.com';
export const SOURCE_URL = 'https://github.com/alice-btc/alice';
// Problems go to the public repository's issues, like the app's Report form.
export const REPORT_URL = `${SOURCE_URL}/issues/new`;
// The last Android build of the wallet, from August 2026. It was released from
// this repository under Alice's numbers, before the wallet moved out, so it
// predates the wallet changes since. Move these to the wallet repository's
// release once it publishes an APK.
export const ANDROID_VERSION = '0.2.0';
export const ANDROID_RELEASE_URL = `${SOURCE_URL}/releases/tag/v${ANDROID_VERSION}`;
export const ANDROID_APK_URL = `${SOURCE_URL}/releases/download/v${ANDROID_VERSION}/Alice-Wallet-beta-${ANDROID_VERSION}-v9.apk`;
// Desktop installers ship on their own GitHub release. They track the release
// number; the wallet APK above does not have to follow. File names are what
// the release workflow emits (Tauri's naming), copied verbatim.
export const DESKTOP_VERSION = '0.2.10';
export const DESKTOP_RELEASE_URL = `${SOURCE_URL}/releases/tag/v${DESKTOP_VERSION}`;
const DESKTOP_DOWNLOAD_BASE = `${SOURCE_URL}/releases/download/v${DESKTOP_VERSION}`;
export const DESKTOP_MAC_URL = `${DESKTOP_DOWNLOAD_BASE}/Alice_${DESKTOP_VERSION}_universal.dmg`;
export const DESKTOP_WINDOWS_URL = `${DESKTOP_DOWNLOAD_BASE}/Alice_${DESKTOP_VERSION}_x64_en-US.msi`;
export const DESKTOP_LINUX_APPIMAGE_URL = `${DESKTOP_DOWNLOAD_BASE}/Alice_${DESKTOP_VERSION}_amd64.AppImage`;
export const DESKTOP_LINUX_DEB_URL = `${DESKTOP_DOWNLOAD_BASE}/Alice_${DESKTOP_VERSION}_amd64.deb`;

// Companion beta distribution, separate from the wallet APK. The TestFlight
// build can be older than the version in this repository. The APK is signed
// with its own key, not Google Play's: it cannot be installed over the Play
// version. Point the APK pair only at a published release, never at a draft.
export const IOS_TESTFLIGHT_URL = 'https://testflight.apple.com/join/SgUry7w6';
const COMPANION_ANDROID_VERSION = '0.2.10';
export const COMPANION_ANDROID_APK_URL: string | undefined = `${SOURCE_URL}/releases/download/v${COMPANION_ANDROID_VERSION}/Alice_${COMPANION_ANDROID_VERSION}_android.apk`;
export const COMPANION_ANDROID_RELEASE_URL: string | undefined = `${SOURCE_URL}/releases/tag/v${COMPANION_ANDROID_VERSION}`;
// The Google Play listing. An install from it updates through the store, and
// the APK above cannot be installed over it.
export const ANDROID_PLAY_URL = 'https://play.google.com/store/apps/details?id=com.alicebitcoin.app';

// Shown under "Alice Wallet" in the download menu. The wallet is a beta that
// holds real bitcoin on mainnet, and the person choosing a download is the
// one who needs to read that, before the release notes rather than after.
export const WALLET_BETA_NOTE = 'Beta, not audited. Small amounts only.';

export const SITE_NAME = 'Alice';

// Where to reach Alice: the footer, the contact menu in the top bar and the
// Organization schema all read them from here.
export const CONTACT_EMAIL = 'contact@alicebtc.com';
export const X_URL = 'https://x.com/askAliceBTC';
// The person carrying the project, named on the about page.
export const FOUNDER_X_URL = 'https://x.com/mariusoffchain';
export const OFFCHAIN_URL = 'https://offchain.media';
export const NOSTR_URL =
  'https://primal.net/p/nprofile1qqs922jm7zh6kzjr3rs2kpzv5prnpc6ard7kpacmtgeuu3tm9gzxt3qckk3sr';

// Drives noindex/robots.txt. True since 2026-10-19: every page carries
// `index, follow`, and robots.txt allows all crawlers and lists the sitemap.
export const SITE_IS_PUBLIC = true;

// Deep-link a question into the Alice app. `autosend=1` asks the app to submit
// the question immediately so Alice is already answering on arrival. Both params
// depend on app-web reading them (a small, separate change on the app side); the
// link opens the app either way, without that change the question just arrives
// prefilled rather than sent.
export function appQuestionUrl(question: string): string {
  return `${APP_URL}/?q=${encodeURIComponent(question)}&autosend=1`;
}

// Starter questions shown in the "try Alice" surfaces. Clicking one hands off to
// the app rather than answering on the marketing page.
export const SUGGESTED_QUESTIONS = [
  'What is self-custody, in plain words?',
  'How do I keep my Bitcoin private?',
  'Are my questions to Alice private?',
  'What is the Ark / Arkade model?',
] as const;
export const SITE_TAGLINE =
  'A private AI companion that helps you understand, hold, and use Bitcoin.';

// The slogan, in one place: the home hero, the shared link-preview card, and
// the alt text that describes that card all read it from here. Changing it
// also means rerunning scripts/generate-og.mjs, which carries its own copy.
export const HERO_TITLE = 'Your Bitcoin questions are nobody’s business.';
export const OG_ALT = HERO_TITLE;

// Labels live in the common dictionary, by id; hrefs are the English routes,
// localized where they are rendered.
export const NAV_LINKS = [
  { id: 'how', href: '/#sovereignty' },
  { id: 'trust', href: '/trust/' },
  { id: 'pricing', href: '/pricing/' },
  { id: 'vs', href: '/vs/chatgpt/' },
] as const;

// Pages that exist today, for the sitemap. Add entries here as pages ship.
export const SITE_ROUTES = [
  '/',
  '/pricing/',
  '/trust/',
  '/privacy/',
  '/memory/',
  '/account-deletion/',
  '/terms/',
  '/credits/',
  '/about/',
  '/vs/chatgpt/',
] as const;

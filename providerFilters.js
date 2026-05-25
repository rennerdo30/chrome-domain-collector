// providerFilters.js

const SHARED_PROVIDER_DOMAINS = [
  'cdn.prismic.io',
  'cdnjs.cloudflare.com',
  'firebaseinstallations.googleapis.com',
  'google.com',
  'googleapis.com',
  'googleusercontent.com',
  'gstatic.com',
  'images.prismic.io',
];

const normalizeDomain = (domain) => domain.trim().toLowerCase().replace(/\.+$/, '');

const isSharedProviderDomain = (domain) => {
  const normalized = normalizeDomain(domain);
  return SHARED_PROVIDER_DOMAINS.some((providerDomain) => (
    normalized === providerDomain || normalized.endsWith(`.${providerDomain}`)
  ));
};

const getSmartDomains = (domains) => {
  const seen = new Set();
  return domains
    .map(normalizeDomain)
    .filter(Boolean)
    .filter((domain) => {
      if (isSharedProviderDomain(domain) || seen.has(domain)) return false;
      seen.add(domain);
      return true;
    })
    .sort((a, b) => a.localeCompare(b));
};

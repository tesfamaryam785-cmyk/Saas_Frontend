<script setup>
const year = new Date().getFullYear()

/** Shopify-style column groups */
const colStore = [
  { label: 'What is CBE Store?', to: '/' },
  { label: 'Open a store', to: '/#shop' },
  { label: 'Home', to: '/' }
]

const colShoppers = [
  { label: 'Sign in', to: '/login' },
  { label: 'Create account', to: '/register' },
  { label: 'My account', to: '/account' },
  { label: 'Orders', to: '/orders' }
]

const colResources = [
  { label: 'Privacy policy', to: '/privacy' },
  { label: 'Terms of use', to: '/terms' },
  { label: 'Cookies', to: '/privacy#cookies' }
]

const colSupport = [
  { label: 'support@cbestore.example', href: 'mailto:support@cbestore.example' },
  { label: '+251 11 123 4567', href: 'tel:+251111234567' },
  { label: 'Addis Ababa, Ethiopia', href: null }
]

const social = [
  { label: 'Facebook', href: 'https://www.facebook.com/combanketh', icon: 'facebook' },
  { label: 'X', href: 'https://www.twitter.com/combankethiopia', icon: 'x' },
  { label: 'YouTube', href: 'https://www.youtube.com/commercialbankofethiopia', icon: 'youtube' },
  { label: 'Instagram', href: 'https://www.instagram.com/commercialbankofethiopia', icon: 'instagram' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@combankethiopia', icon: 'tiktok' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/commercialbankofethiopia/', icon: 'linkedin' },
  { label: 'Telegram', href: 'https://t.me/combankethofficial', icon: 'telegram' }
]
</script>

<template>
  <footer class="sf-footer" role="contentinfo">
    <div class="sf-footer__ambient" aria-hidden="true" />
    <!-- Main link grid -->
    <div class="sf-footer__main">
      <div class="container sf-footer__grid">
        <div class="sf-footer__brand">
          <NuxtLink to="/" class="sf-footer__logo-wrap">
            <img
              src="/cbe-logo.png"
              alt="CBE Store"
              class="sf-footer__logo"
              width="180"
              height="38"
              loading="lazy"
            />
          </NuxtLink>
          <p class="sf-footer__tagline">
            Multi-store commerce with secure checkout—built for modern merchants and shoppers.
          </p>
        </div>

        <div class="sf-footer__col">
          <h2 class="sf-footer__heading">CBE Store</h2>
          <ul class="sf-footer__list">
            <li v-for="item in colStore" :key="item.to">
              <NuxtLink :to="item.to" class="sf-footer__link">{{ item.label }}</NuxtLink>
            </li>
          </ul>
        </div>

        <div class="sf-footer__col">
          <h2 class="sf-footer__heading">Shoppers</h2>
          <ul class="sf-footer__list">
            <li v-for="item in colShoppers" :key="item.to">
              <NuxtLink :to="item.to" class="sf-footer__link">{{ item.label }}</NuxtLink>
            </li>
          </ul>
        </div>

        <div class="sf-footer__col">
          <h2 class="sf-footer__heading">Resources</h2>
          <ul class="sf-footer__list">
            <li v-for="item in colResources" :key="item.to">
              <NuxtLink :to="item.to" class="sf-footer__link">{{ item.label }}</NuxtLink>
            </li>
          </ul>
        </div>

        <div class="sf-footer__col">
          <h2 class="sf-footer__heading">Support</h2>
          <ul class="sf-footer__list">
            <li v-for="(item, i) in colSupport" :key="i">
              <a
                v-if="item.href"
                :href="item.href"
                class="sf-footer__link"
              >{{ item.label }}</a>
              <span v-else class="sf-footer__link sf-footer__link--static">{{ item.label }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <div class="sf-footer__rule" aria-hidden="true" />

    <!-- Legal links + social -->
    <div class="sf-footer__sub">
      <div class="container sf-footer__sub-inner">
        <div class="sf-footer__sub-row">
          <nav class="sf-footer__legal-nav" aria-label="Legal and site">
            <NuxtLink to="/terms" class="sf-footer__legal-link">Terms of Service</NuxtLink>
            <NuxtLink to="/terms" class="sf-footer__legal-link">Legal</NuxtLink>
            <NuxtLink to="/privacy" class="sf-footer__legal-link">Privacy Policy</NuxtLink>
            <NuxtLink to="/sitemap" class="sf-footer__legal-link">Sitemap</NuxtLink>
          </nav>

          <ul class="sf-footer__social" aria-label="Social media">
          <li v-for="s in social" :key="s.icon">
            <a
              :href="s.href"
              class="sf-footer__social-btn"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="s.label"
            >
              <svg v-if="s.icon === 'facebook'" class="sf-footer__social-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              <svg v-else-if="s.icon === 'x'" class="sf-footer__social-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              <svg v-else-if="s.icon === 'youtube'" class="sf-footer__social-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
              <svg v-else-if="s.icon === 'instagram'" class="sf-footer__social-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
              </svg>
              <svg v-else-if="s.icon === 'tiktok'" class="sf-footer__social-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
              </svg>
              <svg v-else-if="s.icon === 'linkedin'" class="sf-footer__social-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              <svg v-else-if="s.icon === 'telegram'" class="sf-footer__social-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.896-.417-1.388.258-2.193.175-.204 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
              </svg>
            </a>
          </li>
        </ul>
        </div>
      </div>

      <p class="sf-footer__copy">
        © {{ year }} Commercial Bank of Ethiopia. All rights reserved.
      </p>
    </div>
  </footer>
</template>

<style scoped>
.sf-footer {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  margin-top: auto;
  font-family: var(--font-sans);
  color: #fff;
  background:
    radial-gradient(ellipse 88% 58% at 88% 4%, rgba(245, 215, 110, 0.14) 0%, transparent 52%),
    radial-gradient(ellipse 52% 48% at 4% 96%, rgba(156, 39, 176, 0.22) 0%, transparent 50%),
    radial-gradient(ellipse 70% 55% at 48% 108%, rgba(90, 15, 107, 0.45) 0%, transparent 55%),
    linear-gradient(168deg, #1c0a24 0%, #2a1036 28%, #351242 52%, #261030 78%, #140818 100%);
  box-shadow:
    inset 0 1px 0 rgba(212, 175, 55, 0.22),
    0 -12px 48px rgba(42, 16, 54, 0.12);
}

.sf-footer__ambient {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background: radial-gradient(ellipse 85% 70% at 50% 40%, transparent 0%, rgba(0, 0, 0, 0.42) 100%);
  opacity: 0.95;
}

.sf-footer__main,
.sf-footer__rule,
.sf-footer__sub {
  position: relative;
  z-index: 1;
}

.sf-footer__main {
  padding: 3.25rem 0 2.75rem;
}

@media (min-width: 768px) {
  .sf-footer__main {
    padding: 4.25rem 0 3.25rem;
  }
}

.sf-footer__grid {
  display: grid;
  gap: 2.5rem 2rem;
  grid-template-columns: 1fr;
}

@media (min-width: 640px) {
  .sf-footer__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .sf-footer__brand {
    grid-column: 1 / -1;
  }
}

@media (min-width: 1100px) {
  .sf-footer__grid {
    grid-template-columns: minmax(180px, 1.2fr) repeat(4, minmax(0, 1fr));
    gap: 2rem 1.75rem;
    align-items: start;
  }

  .sf-footer__brand {
    grid-column: auto;
  }
}

.sf-footer__brand {
  max-width: 20rem;
}

.sf-footer__logo-wrap {
  display: inline-block;
  text-decoration: none;
  margin-bottom: 1.1rem;
}

.sf-footer__logo {
  display: block;
  height: 34px;
  width: auto;
  max-width: min(200px, 75vw);
  object-fit: contain;
  object-position: left center;
  filter: brightness(0) invert(1) drop-shadow(0 2px 14px rgba(0, 0, 0, 0.35));
  opacity: 0.96;
  transition: opacity 0.25s ease, filter 0.25s ease;
}

.sf-footer__logo-wrap:hover .sf-footer__logo {
  opacity: 1;
  filter: brightness(0) invert(1) drop-shadow(0 4px 20px rgba(212, 175, 55, 0.2));
}

.sf-footer__tagline {
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.68);
  font-weight: 400;
  letter-spacing: var(--letter-spacing);
}

.sf-footer__heading {
  margin: 0 0 1.15rem;
  padding-bottom: 0.65rem;
  font-size: 0.7rem;
  font-weight: 600;
  color: rgba(245, 230, 184, 0.92);
  letter-spacing: 0.16em;
  text-transform: uppercase;
  border-bottom: 1px solid rgba(212, 175, 55, 0.28);
}

.sf-footer__list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
}

.sf-footer__link {
  font-size: 0.875rem;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.74);
  text-decoration: none;
  letter-spacing: var(--letter-spacing);
  transition: color 0.22s ease, transform 0.22s ease;
}

.sf-footer__link:hover {
  color: var(--cbe-gold-light);
}

.sf-footer__link--static {
  cursor: default;
  pointer-events: none;
}

.sf-footer__rule {
  height: 1px;
  margin: 0;
  border: none;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(212, 175, 55, 0.35) 18%,
    rgba(255, 255, 255, 0.12) 50%,
    rgba(212, 175, 55, 0.35) 82%,
    transparent 100%
  );
  opacity: 0.95;
}

.sf-footer__sub {
  padding: 1.75rem 0 2.5rem;
}

.sf-footer__sub-inner {
  padding: 1.25rem 1.25rem 1.35rem;
  border-radius: var(--radius-lg);
  background: linear-gradient(165deg, rgba(255, 255, 255, 0.06) 0%, rgba(90, 15, 107, 0.12) 100%);
  border: 1px solid rgba(212, 175, 55, 0.14);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
  backdrop-filter: blur(10px);
}

@media (min-width: 640px) {
  .sf-footer__sub-inner {
    padding: 1.5rem 1.75rem 1.5rem;
  }
}

.sf-footer__sub-row {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: 1.25rem 1.75rem;
}

@media (max-width: 720px) {
  .sf-footer__sub-row {
    grid-template-columns: 1fr;
    justify-items: center;
    gap: 1.35rem;
  }
}

.sf-footer__legal-nav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-start;
  gap: 0.5rem 1.25rem;
  min-width: 0;
}

@media (max-width: 720px) {
  .sf-footer__legal-nav {
    justify-content: center;
  }
}

.sf-footer__legal-link {
  font-size: 0.8125rem;
  color: rgba(255, 255, 255, 0.68);
  text-decoration: none;
  letter-spacing: var(--letter-spacing);
  transition: color 0.22s ease;
}

.sf-footer__legal-link:hover {
  color: var(--cbe-gold-light);
}

.sf-footer__social {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  align-items: center;
  gap: 0.65rem;
  margin: 0;
  padding: 0;
  list-style: none;
  flex-shrink: 0;
  max-width: 100%;
}

@media (max-width: 720px) {
  .sf-footer__social {
    justify-content: center;
    flex-wrap: wrap;
  }
}

.sf-footer__social-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.65rem;
  height: 2.65rem;
  border-radius: 50%;
  border: 1px solid rgba(212, 175, 55, 0.38);
  background: linear-gradient(155deg, rgba(255, 255, 255, 0.11) 0%, rgba(255, 255, 255, 0.04) 100%);
  color: rgba(255, 255, 255, 0.92);
  box-shadow:
    0 4px 18px rgba(0, 0, 0, 0.25),
    inset 0 1px 0 rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(8px);
  transition:
    transform 0.22s ease,
    border-color 0.22s ease,
    background 0.22s ease,
    box-shadow 0.22s ease,
    color 0.22s ease;
}

.sf-footer__social-btn:hover {
  transform: translateY(-3px);
  border-color: rgba(245, 215, 110, 0.65);
  background: linear-gradient(155deg, rgba(245, 215, 110, 0.22) 0%, rgba(90, 15, 107, 0.35) 100%);
  color: #fff;
  box-shadow:
    0 10px 28px rgba(0, 0, 0, 0.35),
    0 0 0 1px rgba(212, 175, 55, 0.2),
    inset 0 1px 0 rgba(255, 255, 255, 0.15);
}

.sf-footer__social-svg {
  width: 1.05rem;
  height: 1.05rem;
}

.sf-footer__copy {
  margin: 0 auto;
  padding-top: 0.35rem;
  padding-inline: 1rem;
  font-size: 0.75rem;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.42);
  letter-spacing: 0.06em;
  max-width: 52rem;
  text-align: center;
}

@media (min-width: 900px) {
  .sf-footer__copy {
    padding-top: 0.6rem;
  }
}
</style>

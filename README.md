# Papri & Co.

Same-day flower and gift delivery in Dhaka. Hand-tied bouquets, boxed roses and a build-your-own bouquet, confirmed on WhatsApp.

A florist and gift delivery theme with ready bouquets, a stem-by-stem builder with a drawn preview, dated delivery and WhatsApp orders. "Papri" means petal.

**Live preview:** https://vimverselab-cms.github.io/florist-gift-delivery/

An [Astro](https://astro.build) theme for the Vimverse Lab CMS. Pages: `/bouquet`, `/builder`, `/checkout`, `/delivery`, `/`, `/policy`.

## 1. Fork

Open https://github.com/vimverselab-cms/florist-gift-delivery and press **Fork**, choosing your own account or organization.
A fork of a public repository is also public.

## 2. Install in the CMS with the GitHub App

1. Sign in to your CMS admin as the site admin.
2. Open **Setup** and press **Connect GitHub**.
3. Install the CMS GitHub App on the account that holds your fork, and give it access to that repository.
4. Choose **Choose existing**, pick the fork and finish the wizard. The CMS detects the theme by
   `cms.config.json` and `src/cms/`, so it installs nothing over your files.
5. At the deploy step choose **hosting platform deploys it**.
   Leave **Run the CMS checks on GitHub Actions** off. This theme uses pnpm, and the workflows the CMS writes
   (CI, SSH, FTP) use npm. For your own server, use the files in `workflows/` of this repository instead.

One CMS admin manages one site, and one repository can belong to only one site.

## 3. Deploy

### GitHub Pages (already set up)

The workflow `.github/workflows/pages.yml` publishes the site on every push to `main`. In your fork open
**Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**, then run the workflow once from the
**Actions** tab. The address is `https://<your-account>.github.io/<repository>/`. If you add a custom domain under
**Settings → Pages**, the next run builds for the domain automatically.

### Vercel

1. At https://vercel.com/new import your fork. Vercel detects Astro (install `pnpm install`, build `pnpm build`, output `dist`).
2. Set the Node.js version to 22.
3. Add these environment variables, then deploy (no base path is needed):

| Variable | Value |
|---|---|
| `PUBLIC_SITE_URL` | your address, for example `https://www.example.com` |
| `PUBLIC_CMS_ADMIN_ORIGINS` | optional. The CMS admin addresses allowed to edit visually. Not set, `https://8000.syedamirali.me` and `https://cms.vimverselab.com` are allowed. Set your own list to replace them, or `none` to allow no admin |

## 4. Custom domain

1. In the Vercel project open **Settings → Domains** and add your domain.
2. At your DNS provider create the records Vercel shows (usually an `A` record for the root domain and a
   `CNAME` for `www`). Vercel issues the HTTPS certificate when they resolve.
3. In the CMS open **Settings → Live address** and enter the same address. Redeploy if you changed
   `PUBLIC_SITE_URL`.

### Which CMS admins may edit the site

The visual editor only answers a CMS admin whose address is on a list. By default that list is
`https://8000.syedamirali.me` and `https://cms.vimverselab.com`. Change it with the variable
`PUBLIC_CMS_ADMIN_ORIGINS` (comma-separated, replaces the defaults) or switch it off with `none`:

- GitHub Pages: repository **Settings → Secrets and variables → Actions → Variables**, name `CMS_ADMIN_ORIGINS`.
- Vercel: **Settings → Environment Variables**, name `PUBLIC_CMS_ADMIN_ORIGINS`.
- Locally: `.env`, see `.env.example`.

## Edit the content

| What | Where |
|---|---|
| Page texts, links, images | visual editor, stored in `content/data/` |
| Page titles and descriptions | `content/seo/` |
| Colours | `content/globals/theme.json` |
| Products and other lists, order number | the scripts in `public/` (not editable in the CMS) |

All businesses, people and organisations shown are fictional samples. Before going live, replace the sample names,
phone and payment numbers, addresses, prices and photos.

## Make it yours

- **Name, phone and WhatsApp:** edit `public/assets/js/config.js`.
- **Bouquets and prices:** edit `BOUQUETS` in `public/assets/js/data.js`. `sizes(classic, grand, luxe, stems)` sets three prices.
- **Builder:** edit `STEMS`, `WRAPPERS` and `RIBBONS` in `public/assets/js/data.js`, and the stem limits in `builder` in `public/assets/js/config.js`. `shape` picks the drawing.
- **Zones, times and cut-offs:** edit `delivery` in `public/assets/js/config.js`. All times are Dhaka time. The strip at the top counts down to the first zone's cut-off.
- **Payment numbers:** edit `payments` in `public/assets/js/config.js`.
- **Holiday notice:** set `delivery.notice` in `public/assets/js/config.js`.
- **Bag lines:** the same bouquet with a different size, add-on or note stays on its own line, because the key is made from all of its options.
- **Colours:** change the variables at the top of `public/assets/css/style.css`. `:root` is the light theme, `.dark` is the dark theme. The light colours also come from `content/globals/theme.json`, which wins over `:root`.
- **Fonts:** change the Google Fonts link in each file in `src/pages/` and the `--font-*` variables in `public/assets/css/style.css`.
- **Photos:** replace the Pexels number in `public/assets/js/data.js` or the `src` in the page, then update `CREDITS.md`.

## How WhatsApp works

Each form builds a message with a reference ID and opens `wa.me` with the text filled in. Nothing is sent until the visitor presses send in WhatsApp, and nothing is charged on the site. Messages are kept under about 1,800 encoded characters; long lists are shortened. The last 20 submissions stay in the visitor's own browser.

## Before you sell or launch

- [ ] Set your real bKash, Nagad and bank details.
- [ ] Check delivery fees and cut-off times.
- [ ] Change the "Order before 4 pm" tag on the home page if you change the cut-off.
- [ ] Replace the sample business name, people, reviews, prices and contact details.
- [ ] Read the page text (`content/data/policy.json`) with someone who knows your business. It is sample text, not legal advice.

## Licence

The theme is released under the [MIT licence](LICENSE). Third-party images, fonts, icons and libraries are not
covered by it and keep their own licences. Photo sources are listed in [CREDITS.md](CREDITS.md).

## Develop

Needs Node.js 22.12 or newer and [pnpm](https://pnpm.io) 10.

```bash
pnpm install
pnpm dev
pnpm cms:check && pnpm build
```

The original build brief is in [AGENT_PROMPT.md](AGENT_PROMPT.md).
Rules for developers and coding agents are in [AGENTS.md](AGENTS.md), and how the site works with the CMS in [CMS.md](CMS.md).

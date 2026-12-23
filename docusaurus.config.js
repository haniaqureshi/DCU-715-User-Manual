import {themes as prismThemes} from 'prism-react-renderer';
import figureRegister from "./plugins/remark-figure-register.mjs";

// PDF numbering plugin (see plugins/remark-pdf-numbering.mjs)
import pdfNumbering from "./plugins/remark-pdf-numbering.mjs";

// Writes llms.txt, llms-full.txt and sitemap.md for AI agents (see plugins/llms-files.mjs)
import llmsFiles from "./plugins/llms-files.mjs";

// true only while "yarn pdf" runs, so the numbers never appear on the website
const IS_PDF_BUILD = process.env.PDF_BUILD === 'true';

// Which edition is being built (see scripts/build-pdf.mjs and src/components/Edition.jsx):
//   "customer" - the printed PDF shipped with the DCU. Advanced Settings pages are left out
//                and <InternalOnly> content is hidden.
//   "internal" - the website and the ITR Internal PDF. Everything is shown.
const EDITION = IS_PDF_BUILD && process.env.PDF_EDITION === 'customer' ? 'customer' : 'internal';

// Docs left out of the Customer PDF (paths inside the docs folder).
// The whole Advanced Settings section is left out; the DCU Setup overview has a one-line note instead.
const CUSTOMER_EXCLUDE = ['4-DCUSetup/4-AdvanceSettings/**'];

// Docusaurus' own default exclude list, kept so files starting with "_" are still skipped
const DEFAULT_EXCLUDE = ['**/_*.{js,jsx,ts,tsx,md,mdx}', '**/_*/**', '**/*.test.{js,jsx,ts,tsx}', '**/__tests__/**'];

// The two PDFs, published next to the website by .github/workflows/deploy.yml
const PDF_FILES = {
  customer: 'DCU715-User-Manual-Customer.pdf',
  internal: 'DCU715-User-Manual-Internal.pdf',
};

// Docs version shown in the navbar. Update this when you tag a new release on GitHub.
const DOCS_VERSION = 'v1.0.0';
const GITHUB_REPO = 'https://github.com/haniaqureshi/DCU-715-User-Manual';
// The "Support" link in the top bar opens an email to this address
const SUPPORT_URL = 'mailto:support@ITR.com';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'DCU715',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://haniaqureshi.github.io',
  // The PDF build is served from the root of localhost:3000, so it needs '/'.
  // The website on GitHub Pages lives under /DCU-715-User-Manual/.
  baseUrl: IS_PDF_BUILD ? '/' : '/DCU-715-User-Manual/',
  organizationName: 'haniaqureshi',
  projectName: 'DCU-715-User-Manual',
  // The PDF tool can only open pages saved as folder/index.html, so the PDF
  // build keeps Docusaurus' default; the website uses trailingSlash: false.
  trailingSlash: IS_PDF_BUILD ? undefined : false,

  onBrokenLinks: 'throw',

  // The Customer PDF leaves out the Advanced Settings pages on purpose, so links to them
  // (inside <InternalOnly>) can't be resolved there. Don't warn about those in that build.
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: EDITION === 'customer' ? 'ignore' : 'warn',
    },
  },

  // "generated" holds llms.txt, llms-full.txt and sitemap.md (made by plugins/llms-files.mjs)
  staticDirectories: ['static', 'generated'],

  // Read by the footer (src/theme/Footer) for the Contact link
  customFields: {
    supportUrl: SUPPORT_URL,
    // Read by <InternalOnly> and <CustomerOnly> (src/components/Edition.jsx)
    edition: EDITION,
  },

  // Inter: the site font (free; it's the font Tonder's docs fall back to)
  stylesheets: [
    {
      href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400..700&display=swap',
      type: 'text/css',
    },
  ],

  // Re-applies "sidebar hidden" before the page paints, so the sidebar doesn't flash
  headTags: [
    {tagName: 'link', attributes: {rel: 'preconnect', href: 'https://fonts.googleapis.com'}},
    {tagName: 'link', attributes: {rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous'}},
    {
      tagName: 'script',
      attributes: {},
      innerHTML:
        "try{if(localStorage.getItem('itr-docs-sidebar-hidden')==='true'){document.documentElement.setAttribute('data-sidebar-hidden','true')}}catch(e){}",
    },
  ],

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  plugins: [
    llmsFiles,
    [
      'docusaurus-plugin-image-zoom',
      {
        selector: '.markdown img',
        background: {
          light: 'rgb(255, 255, 255)',
          dark: 'rgb(50, 50, 50)',
        },
      },
    ],
  ],

  presets: [
    [
      'classic',
      ({
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
          // The Customer PDF leaves out the Advanced Settings pages
          exclude: EDITION === 'customer' ? [...DEFAULT_EXCLUDE, ...CUSTOMER_EXCLUDE] : DEFAULT_EXCLUDE,
          // add chapter/section numbers only when building the PDF
          remarkPlugins: IS_PDF_BUILD ? [figureRegister, pdfNumbering] : [figureRegister],
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themes: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        language: ['en'],
        indexDocs: true,
        indexBlog: false,
        indexPages: false,
        docsRouteBasePath: '/',
      },
    ],
  ],

  themeConfig:
    ({
      image: 'img/docusaurus-social-card.jpg',
      colorMode: {
        respectPrefersColorScheme: true,
      },
      zoom: {
        selector: '.markdown :not(em) > img',
        config: {
          margin: 24,
          scrollOffset: 0,
        },
      },
      themeConfig: {
        tableOfContents: {
          minHeadingLevel: 2,
          maxHeadingLevel: 5,
        },
      },
      navbar: {
        title: 'DCU 715',
        items: [
          // Version label (not a tab) - links to the GitHub releases page
          {
            type: 'html',
            position: 'left',
            className: 'navbar-version',
            value: `<a href="${GITHUB_REPO}/releases" target="_blank" rel="noopener noreferrer" title="Docs version ${DOCS_VERSION} (view releases on GitHub)">${DOCS_VERSION}</a>`,
          },
          // Thin grey divider between the version and the tabs
          {
            type: 'html',
            position: 'left',
            className: 'navbar-divider',
            value: '<span aria-hidden="true"></span>',
          },
          // Home tab - the docs home page (src/pages/index.js)
          {
            to: '/',
            label: 'Home',
            position: 'left',
            className: 'navbar-tab',
            activeBaseRegex: '^/$',
          },
          // Documentation tab - active on every docs page except Home and Search
          {
            to: '/intro',
            label: 'Documentation',
            position: 'left',
            className: 'navbar-tab',
            activeBaseRegex: '^/(?!$|search)',
          },
          // Right side of the top row (the search box is centred by CSS)
          // "Download PDF" menu with both editions of the manual
          {
            type: 'dropdown',
            label: 'Download PDF',
            position: 'right',
            className: 'navbar-download',
            items: [
              {
                label: 'Customer edition',
                to: `pathname:///${PDF_FILES.customer}`,
                target: '_blank',
              },
              {
                label: 'ITR Internal edition',
                to: `pathname:///${PDF_FILES.internal}`,
                target: '_blank',
              },
            ],
          },
          {
            href: SUPPORT_URL,
            label: 'Support',
            position: 'right',
            className: 'navbar-support',
          },
          {
            type: 'localeDropdown',
            position: 'right',
          },
          {
            type: 'custom-sidebarToggle',
            position: 'right',
          },
        ],
      },

      // The footer is a custom component: edit its links in src/theme/Footer/index.js
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
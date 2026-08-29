import type { Software } from '@/types/content'

export const software: Software[] = [
  {
    id: 'sw-gbc-lims',
    slug: 'gbc-lims',
    kind: 'software',
    title: 'GBC LIMS',
    tagline: 'Laboratory Information Management System for assay and materials-testing labs.',
    description:
      'GBC LIMS tracks samples from registration through verification, results entry, QC and certified reporting. Built as a full-stack web app (React frontend, .NET 8 API) for small assay labs that need traceability and auditable results without a six-figure enterprise LIMS contract.',
    category: 'Laboratory / Enterprise',
    tags: ['LIMS', 'Assay', 'Laboratory', 'Web App', '.NET', 'React'],
    featured: true,
    status: 'published',
    publishedAt: '2026-08-04',
    updatedAt: '2026-08-05',
    accent: 'cyan',
    platforms: ['Web'],
    status_badge: 'Beta',
    screenshots: [
      { src: '/screenshots/gbc-lims/dashboard.png', alt: 'GBC LIMS dashboard with sample throughput chart and status distribution', caption: 'Dashboard' },
      { src: '/screenshots/gbc-lims/sample-registration.png', alt: 'GBC LIMS sample registration form', caption: 'Sample registration' },
      { src: '/screenshots/gbc-lims/sample-management.png', alt: 'GBC LIMS sample management table with search and filters', caption: 'Sample management' },
      { src: '/screenshots/gbc-lims/results-entry.png', alt: 'GBC LIMS results entry form with major oxide assay fields', caption: 'Results entry' },
      { src: '/screenshots/gbc-lims/qc-management.png', alt: 'GBC LIMS QC management with pass-rate trend chart', caption: 'QC management' },
    ],
    features: [
      { title: 'Sample lifecycle tracking', description: 'Samples move through registration, verification, results entry and QC with a full status history.' },
      { title: 'QC Management', description: 'Duplicate, standard and blank results are checked and flagged against configured tolerances.' },
      { title: 'Certificate of Analysis generator', description: 'Certificates are generated directly from verified result sets, not assembled by hand.' },
      { title: 'File management', description: 'Supporting files are uploaded and linked directly to the sample they belong to.' },
      { title: 'Role-based access', description: 'Admin, Chemist, Engineer, QA and Manager roles each see and approve only what their role permits.' },
      { title: 'Admin panel', description: 'User management, password resets and system settings for lab administrators.' },
    ],
    requirements: [
      { label: 'Access', value: 'Any modern browser (Chrome, Edge, Safari, Firefox)' },
      { label: 'Device', value: 'Desktop or tablet' },
      { label: 'Connection', value: 'Internet connection required' },
    ],
    installation: [
      'Not yet publicly deployed - currently in private development and testing.',
      'Once live, no installation is needed: it runs in the browser and is accessed at a URL.',
    ],
    releases: [
      {
        version: 'Private beta',
        date: '2026-08-05',
        changelog: [
          'Added admin password reset, file-to-sample linking, notifications, sample history and pagination',
          'Wired Admin Panel, File Management and QC Management to the real backend',
          'Added EF Core migrations and a safe first-admin bootstrap for fresh deployments',
          'Hardened the backend: fail-fast JWT secret, dev-only test-account seeding, restricted CORS',
          'Added mobile-responsive layout across the app',
        ],
        files: [],
      },
    ],
  },
  {
    id: 'sw-shop-keeper',
    slug: 'the-shop-keeper',
    kind: 'software',
    title: 'The Shop Keeper',
    tagline: 'Point-of-sale and inventory management for small shops, built to keep working offline.',
    description:
      'The Shop Keeper gives small shop owners a straight answer to "am I actually making money?" It tracks inventory, sales, expenses and supplier costs across one or more branches, then rolls them into plain-language profitability reports. Runs fully offline and syncs when a connection is available, so a shop floor with patchy internet keeps working.',
    category: 'Business / Retail',
    tags: ['Retail', 'POS', 'Inventory', 'Profitability', 'Offline-first', 'Multi-tenant'],
    featured: true,
    status: 'published',
    publishedAt: '2026-08-08',
    updatedAt: '2026-08-26',
    accent: 'accent',
    platforms: ['Web'],
    status_badge: 'Beta',
    screenshots: [
      { src: '/screenshots/shop-keeper/dashboard.png', alt: 'The Shop Keeper dashboard with revenue, profit and inventory value stats', caption: 'Dashboard' },
      { src: '/screenshots/shop-keeper/pos-cart.png', alt: 'The Shop Keeper point-of-sale screen with items in cart', caption: 'Point of sale' },
      { src: '/screenshots/shop-keeper/inventory.png', alt: 'The Shop Keeper inventory list with stock levels and pricing', caption: 'Inventory' },
    ],
    features: [
      { title: 'Profitability by item', description: 'Selling price, cost and margin are tracked per product, not just per sale.' },
      { title: 'Offline-first POS', description: 'Sales, inventory and customer data are usable offline and sync automatically once back online.' },
      { title: 'Multi-branch management', description: 'Businesses with more than one location manage stock and staff per branch from one account.' },
      { title: 'Role-based employee permissions', description: 'Owners, managers and cashiers each get access scoped to what their role needs.' },
      { title: 'Subscription billing', description: 'Free and paid tiers, with paid upgrades processed through Paystack.' },
      { title: 'Audit logging', description: 'Every change is logged for accountability, with customer/supplier personal data redacted in the log itself.' },
    ],
    requirements: [
      { label: 'Access', value: 'Any modern browser (Chrome, Edge, Safari, Firefox)' },
      { label: 'Device', value: 'Desktop, tablet or phone' },
      { label: 'Install', value: 'Installable as an app via the browser (Add to Home Screen) - no app store needed' },
    ],
    installation: [
      'Not yet publicly deployed - currently in private testing.',
      'Once live: open the app in a browser, then use "Add to Home Screen" (mobile) or the browser\'s install prompt (desktop) to install it like a native app.',
    ],
    releases: [
      {
        version: 'Private beta',
        date: '2026-08-26',
        changelog: [
          'Added switchable brand color themes and an About page with sales achievements',
          'Fixed mobile dropdown overflow and locale-specific currency formatting',
          'Added PII redaction in audit logs and idle-session auto-logout',
          'Added Paystack subscription billing with plan tiers',
          'Added rate limiting, accessibility fixes, and skeleton loading states',
        ],
        files: [],
      },
    ],
  },
]

KLIX - Arabic RTL Cloud VPS Reseller Platform
Project Folder Structure (Step 1)

klix/
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
├── next.config.mjs
├── tailwind.config.ts
├── postcss.config.mjs
├── components.json
├── supabase/
│   └── migrations/
│       └── 001_init.sql
├── public/
│   ├── fonts/
│   │   └── IBM-Plex-Sans-Arabic/
│   └── images/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx                    # Landing page (/)
│   │   ├── globals.css
│   │   ├── (auth)/
│   │   │   ├── layout.tsx
│   │   │   ├── login/
│   │   │   │   └── page.tsx
│   │   │   └── register/
│   │   │       └── page.tsx
│   │   ├── (dashboard)/
│   │   │   ├── layout.tsx
│   │   │   ├── dashboard/
│   │   │   │   ├── page.tsx
│   │   │   │   └── servers/
│   │   │   │       └── [id]/
│   │   │   │           └── page.tsx
│   │   │   └── checkout/
│   │   │       └── [planId]/
│   │   │           └── page.tsx
│   │   ├── (admin)/
│   │   │   ├── layout.tsx
│   │   │   └── admin/
│   │   │       └── page.tsx
│   │   └── api/
│   │       ├── auth/
│   │       │   └── route.ts
│   │       ├── orders/
│   │       │   └── route.ts
│   │       ├── servers/
│   │       │   └── [id]/
│   │       │       ├── metrics/
│   │       │       │   └── route.ts
│   │       │       └── action/
│   │       │           └── route.ts
│   │       └── admin/
│   │           └── approve/
│   │               └── route.ts
│   ├── components/
│   │   ├── ui/
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   ├── select.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── progress.tsx
│   │   │   ├── modal.tsx
│   │   │   ├── toast.tsx
│   │   │   ├── skeleton.tsx
│   │   │   ├── separator.tsx
│   │   │   └── tooltip.tsx
│   │   ├── forms/
│   │   │   ├── login-form.tsx
│   │   │   ├── register-form.tsx
│   │   │   └── checkout-form.tsx
│   │   ├── layout/
│   │   │   ├── header.tsx
│   │   │   ├── footer.tsx
│   │   │   ├── dashboard-sidebar.tsx
│   │   │   └── admin-sidebar.tsx
│   │   ├── dashboard/
│   │   │   ├── server-card.tsx
│   │   │   ├── server-metrics.tsx
│   │   │   ├── server-actions.tsx
│   │   │   ├── order-card.tsx
│   │   │   └── status-badge.tsx
│   │   └── admin/
│   │       ├── order-table.tsx
│   │       ├── receipt-viewer.tsx
│   │       └── approve-modal.tsx
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── client.ts
│   │   │   ├── server.ts
│   │   │   ├── middleware.ts
│   │   │   └── admin.ts
│   │   ├── ovh/
│   │   │   └── index.ts
│   │   ├── utils.ts
│   │   ├── rate-limit.ts
│   │   ├── constants.ts
│   │   └── validations.ts
│   ├── hooks/
│   │   ├── use-auth.ts
│   │   ├── use-servers.ts
│   │   ├── use-orders.ts
│   │   └── use-toast.ts
│   ├── types/
│   │   ├── database.ts
│   │   ├── ovh.d.ts
│   │   └── index.ts
│   └── middleware.ts
└── README.md

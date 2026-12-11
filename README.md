# OSL Waterproofing Solution & Chemicals
### Full-Stack Business Website — React + Vite + Supabase + Vercel

---

## ⚡ Tech Stack

| Layer       | Technology                    |
|-------------|-------------------------------|
| Frontend    | React 18 + Vite 5             |
| Database    | Supabase (PostgreSQL)         |
| Storage     | Supabase Storage (images)     |
| Deployment  | Vercel                        |
| Styling     | Pure CSS (no Tailwind needed) |

---

## 🗄️ Step 1 — Set up Supabase

1. Go to [supabase.com](https://supabase.com) → **New Project**
2. Name it `omshreelakshmipati`, choose a region close to India (e.g. `ap-south-1`)
3. Go to **SQL Editor** → paste the entire contents of `supabase/schema.sql` → **Run**
4. Go to **Storage** → **New Bucket**
   - Name: `product-images`
   - Public: ✅ **Yes**
5. Go to **Settings → API** → copy:
   - **Project URL** → `VITE_SUPABASE_URL`
   - **anon public key** → `VITE_SUPABASE_ANON_KEY`

---

## 🔑 Step 2 — Environment Variables

```bash
cp .env.example .env
```

Edit `.env`:
```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

---

## 💻 Step 3 — Run locally

```bash
npm install
npm run dev
# → http://localhost:3000
```

---

## 🚀 Step 4 — Deploy to Vercel

### Option A — Vercel CLI (fastest)
```bash
npm install -g vercel
vercel
# Follow prompts, then add env vars when asked
```

### Option B — Vercel Dashboard
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → Import your repo
3. Add environment variables in Vercel dashboard:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Click **Deploy** ✅

---

## 🔎 SEO: prerendered pages

`npm run build` runs `vite build` and then `scripts/prerender.mjs`. The script reads the public website content from Supabase and writes crawlable HTML for `/`, `/blogs` and every published post, plus `sitemap.xml`, `robots.txt` and `404.html`.

- **`SITE_URL`** (optional env var): the canonical site address. Default: `https://www.waterproofingoslservices.com`.
- **Content changes** show to visitors at once, but reach the static HTML, sitemap and link previews only after the next deployment. Use a Vercel Deploy Hook after publishing posts.
- On Vercel the build fails if Supabase cannot be reached, so the previous deployment stays live. Locally it only warns.
- Offline build with sample content: `PRERENDER_DATA=tests/fixtures/content.json npm run build`. Tests: `npm test`.

Reports: [docs/seo/](docs/seo/).

---

## 🔐 Admin Access

- Scroll to the very bottom of the website footer
- Click the tiny **"admin"** link (low-contrast, hidden from regular visitors)
- **Default password:** `admin123`
- Change it in: `src/components/Login.jsx` → `if (pw === 'admin123')`

---

## 📁 Project Structure

```
omshreelakshmipati/
├── .env.example              ← Copy to .env and fill values
├── .gitignore
├── vercel.json               ← SPA routing for Vercel
├── package.json
├── vite.config.js
├── index.html
├── public/
│   └── favicon.svg
├── supabase/
│   └── schema.sql            ← Run this in Supabase SQL Editor first
└── src/
    ├── App.jsx               ← Root: public / login / admin switcher
    ├── main.jsx
    ├── styles/globals.css    ← All CSS
    ├── data/seed.js          ← (legacy reference only, data is in Supabase)
    ├── lib/
    │   ├── supabase.js       ← Supabase client + image upload helpers
    │   └── db.js             ← All CRUD operations + inventory deduction
    ├── hooks/
    │   └── useDB.js          ← Central state + all actions (React hook)
    ├── utils/
    │   └── helpers.js        ← fmt, fmtDate, grandTotal, sendWA, etc.
    └── components/
        ├── shared/index.jsx  ← Toast, Confirm, Modal
        ├── Login.jsx
        ├── public/
        │   ├── PublicSite.jsx
        │   ├── Navbar.jsx
        │   ├── Hero.jsx       ← Auto-rotating slides from DB
        │   ├── Sections.jsx   ← Products show real images from Storage
        │   └── ContactFooter.jsx
        └── admin/
            ├── AdminPanel.jsx
            ├── website/
            │   └── WebsiteEditors.jsx   ← All CRUD with image upload
            └── business/
                ├── BizPages1.jsx        ← Dashboard, Clients, Orders
                ├── BizPages2.jsx        ← Employees, Salaries, Notify
                ├── Inventory.jsx        ← Stock management with images
                └── PrintViews.jsx       ← Invoice + Payslip print/PDF
```

---

## ✨ Feature Summary

### Public Website (live from Supabase)
- Hero slides with auto-rotation — editable in admin
- Products with real uploaded photos
- Services, Testimonials, Projects — all DB-driven
- Contact form opens pre-filled email

### Admin Panel — Website Management
| Section | Features |
|---|---|
| Company Info | Edit all text, phones, email |
| Hero Slides | Add/edit/delete with sort order |
| Products | Full CRUD + image upload to Supabase Storage |
| Services | Edit with emoji icon picker |
| Testimonials | Add/edit reviews with star rating |

### Admin Panel — Business Operations
| Section | Features |
|---|---|
| Dashboard | Revenue, pending, overdue, low-stock alerts |
| Clients | Full CRUD + WhatsApp / Email per client |
| Invoices | Create invoices → auto-deducts inventory → print PDF → send WhatsApp/Email |
| Inventory | Products with images, stock levels, low-stock alerts, full history log |
| Employees | Profiles with bank + IFSC details |
| Salary Manager | Monthly payroll, pay button → auto-sends WhatsApp payslip |
| Notifications | Bulk reminders, monsoon alerts, overdue alerts, thank-you messages |

### Inventory & Stock
- Every invoice automatically deducts stock quantities
- Editing/deleting an invoice restores stock
- Full transaction history per item (deduct / restock / adjust)
- Low stock alerts on dashboard and inventory page

---

## 🔄 How Inventory Works

```
Create Invoice
     │
     ▼
For each line item with inventory_id:
     │
     ├─→ Deduct qty from inventory.stock_qty
     └─→ Log to inventory_transactions (type: 'deduct')

Delete Invoice
     │
     ▼
Restore all deducted quantities
     └─→ Log to inventory_transactions (type: 'restock')
```

---

## 🎨 Customisation

| What | Where |
|---|---|
| Admin password | `src/components/Login.jsx` |
| Brand colours | `:root` in `src/styles/globals.css` |
| GST rate | `src/utils/helpers.js` → `gst()` function |
| WhatsApp number | `src/components/public/ContactFooter.jsx` |

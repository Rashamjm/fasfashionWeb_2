# fasfashion — Sri Lankan Online Dress Boutique (Full-Stack Ready)

A professional, fully responsive e-commerce website for **fasfashion**, a Sri Lankan online dress shop. Built with **Vite + React 19 + TypeScript + Tailwind CSS v4**. Now includes **Supabase** integration for real database, auth, and order storage.

Currency: **Sri Lankan Rupees (LKR / රු.)**
Delivery: **Island-wide shipping**

![fasfashion](public/images/hero-dress.jpg)

---

## 🇱🇰 Sri Lankan Store Features

- ✅ Prices displayed in **LKR (රු.)**
- ✅ Product names and descriptions adapted for Sri Lankan customers
- ✅ Free shipping threshold set to **රු. 10,000**
- ✅ Local shipping rate of **රු. 450**
- ✅ Sri Lankan contact details and address
- ✅ Cash on Delivery (COD) option at checkout
- ✅ Categories for weddings, Avurudu, office, beach, and casual island wear

---

## ✨ Website Features

- **Home Page** — Hero banner, featured collections, categories, customer reviews, newsletter
- **Shop Page** — Filter by category, sort by price/rating, product grid
- **Product Detail Page** — Size/color selection, quantity picker, related products
- **Shopping Cart** — Add/remove items, update quantities, saved in browser
- **Checkout Flow** — Shipping form, order summary, COD or card payment
- **About & Contact Pages** — Brand story and contact form
- **FAQ, Privacy, Terms, Shipping, Returns Pages** — Complete legal and info pages
- **Advanced Filters** — Filter by category, gender (men/women/kids), and product type (dress/accessory/footwear)
- **Wishlist** — Save favorite products with heart icon
- **Customer Account** — Login/signup page (with Supabase)
- **WhatsApp Button** — Floating WhatsApp chat button
- **Fully Responsive** — Works on mobile, tablet, and desktop
- **Smooth Animations** — Page transitions and scroll animations

### 🛠 Admin Dashboard Features

Access the admin panel at: `/admin`

- **Dashboard Overview** — Total orders, revenue, products, pending orders
- **Product Management** — Add, edit, delete products; change prices, images, sizes, colors
- **Order Management** — View orders, update status (pending/processing/shipped/delivered/cancelled)
- **Site Settings** — Change store name, logo, hero text, hero image, currency, shipping cost, COD option
- **Backup & Restore** — Export all data to JSON or import from a backup file

**Local-only mode password:** `admin123`  
**Supabase mode:** Login with admin email and password

---

## 🛠 Technologies Used

| Category | Technology |
|----------|------------|
| **Frontend Framework** | Vite |
| **UI Library** | React 19 |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS v4 |
| **Routing** | React Router v7 |
| **Icons** | Lucide React |
| **Animations** | Framer Motion |
| **Backend / Database** | Supabase (PostgreSQL + Auth + Storage) |
| **Authentication** | Supabase Auth |
| **Chat** | WhatsApp integration |
| **Payments** | Not integrated yet (PayHere / Stripe ready) |

---

## 🗄 Database & Backend

This project now includes **Supabase** integration. Supabase provides:

- **PostgreSQL database** for products, orders, and settings
- **Authentication** for admin users
- **Row Level Security (RLS)** to protect data
- **Storage** for product images

### Two modes of operation:

#### 1. Local Demo Mode (No Supabase configured)
- Works immediately after `npm install`
- Uses `localStorage` for cart, products, orders, and settings
- Admin password: `admin123`
- Changes only persist in the same browser

#### 2. Full-Stack Mode (Supabase configured)
- Products, orders, and settings are stored in Supabase PostgreSQL
- Admin login uses Supabase Auth
- Multiple visitors see the same data
- Orders are saved safely on the server

---

## 🚀 Supabase Setup Guide

### Step 1: Create Supabase Account

1. Go to [https://supabase.com](https://supabase.com)
2. Sign up for a free account
3. Click **New Project**
4. Give it a name like `fasfashion`
5. Choose a region close to Sri Lanka (e.g. Singapore)
6. Wait for the project to be ready

### Step 2: Get Your API Keys

1. In Supabase, go to **Project Settings** → **API**
2. Copy:
   - **Project URL**
   - **anon public API key**

### Step 3: Add Environment Variables

1. In your project folder, copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Open `.env` and paste your keys:
   ```env
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   ```

### Step 4: Create Database Tables

1. In Supabase, go to **SQL Editor**
2. Click **New query**
3. Open `database/schema.sql` from this project
4. Copy and paste all the SQL into the editor
5. Click **Run**

### Step 5: Add Default Products

1. In the SQL Editor, open `database/seed.sql`
2. Copy and paste the SQL
3. Click **Run**

This inserts the default products (dresses, accessories, footwear) and default settings into the database.

### Step 6: Create an Admin User

1. Go to **Authentication** → **Users**
2. Click **Add user** → **Create new user**
3. Enter an email and password (e.g. `admin@fasfashion.com`)
4. After creating, go to **SQL Editor**
5. Open `database/make-admin.sql`
6. Replace `user@example.com` with your admin email
7. Run the SQL

Now you can login to `/admin` with that email and password.

### Step 7: Run the App

```bash
npm install
npm run dev
```

Go to `http://localhost:5173/admin` and login with your Supabase admin email.

---

## 💳 Payment Gateways

No payment gateway is connected yet. For Sri Lanka, recommended options:

| Payment Gateway | Best For |
|-----------------|----------|
| **PayHere** | Best for Sri Lanka — Visa, Mastercard, eZCash, mCash, Genie |
| **Stripe** | International cards |
| **PayPal** | International customers |

**Recommendation:** Start with **PayHere** for Sri Lankan customers.

---

## 📤 How to Publish to GitHub

### Step 1: Create a GitHub Account

Go to [https://github.com/signup](https://github.com/signup) and sign up for free.

### Step 2: Create a New Repository

1. Log in to GitHub
2. Click the **+** icon in the top-right corner
3. Select **New repository**
4. Name it `fasfashion`
5. Choose **Public** (or Private)
6. Click **Create repository**

### Step 3: Upload Your Code

Open your terminal in the project folder and run:

```bash
git init
git add .
git commit -m "Initial commit: fasfashion Sri Lankan dress shop"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/fasfashion.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

---

## 🌐 Websites to Sign Up For

| Purpose | Service | Cost |
|---------|---------|------|
| **Code storage** | GitHub | Free |
| **Backend + Database + Auth** | Supabase | Free tier |
| **Hosting** | Vercel or Netlify | Free tier |
| **Domain** | Namecheap, Porkbun, Cloudflare | ~$10–20/year |
| **Payments** | PayHere or Stripe | Transaction fees |
| **Email** | Gmail / Zoho Mail | Free or low cost |

### Notes:
- Free subdomains: Vercel (`*.vercel.app`), Netlify (`*.netlify.app`)
- Custom domains must be purchased
- SSL certificates are free on Vercel/Netlify

---

## 🚀 How to Deploy to Vercel

### Method 1: Connect GitHub Repository (Recommended)

1. Go to [https://vercel.com](https://vercel.com) and sign up with GitHub
2. Click **Add New Project**
3. Select your `fasfashion` GitHub repository
4. Add environment variables in Vercel:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Click **Deploy**
6. Your site will be live at `https://fasfashion.vercel.app`

### Method 2: Manual Upload

1. Run `npm run build` locally
2. Drag the `dist/` folder into Vercel's dashboard

---

## 💻 How to Run Locally on Your Laptop

### Prerequisites

- [Node.js](https://nodejs.org/) installed (LTS version recommended)

### Steps

```bash
# 1. Extract the downloaded fasfashion-source-code.tar.gz

# 2. Navigate to the folder
cd fasfashion

# 3. Install dependencies
npm install

# 4. (Optional) Configure Supabase
# Copy .env.example to .env and add your Supabase keys

# 5. Start the development server
npm run dev

# 6. Open the link in your browser
# Usually http://localhost:5173
```

### Build for production:

```bash
npm run build
```

---

## 📁 Project Structure

```
fasfashion/
├── database/             # Supabase SQL files
│   ├── schema.sql          # Creates tables and security policies
│   ├── seed.sql            # Default products
│   └── make-admin.sql      # Makes a user admin
├── public/                 # Static images and favicon
├── src/
│   ├── components/         # Navbar, Footer, ProductCard
│   ├── context/            # CartContext, AdminContext
│   ├── data/               # Default product data
│   ├── lib/                # Supabase client, format helpers
│   ├── pages/              # Store pages + admin pages
│   ├── App.tsx             # Main app with routes
│   └── ...
├── .env.example           # Environment variables template
├── package.json
├── vercel.json
└── README.md
```

---

## ✅ Quick Checklist to Go Live

- [ ] Download and extract `fasfashion-source-code.tar.gz`
- [ ] Run `npm install` and `npm run dev` to test locally
- [ ] Sign up for Supabase and create a project
- [ ] Run `database/schema.sql` and `database/seed.sql`
- [ ] Create admin user and run `database/make-admin.sql`
- [ ] Add Supabase keys to `.env` file
- [ ] Sign up for GitHub and push code
- [ ] Deploy to Vercel and add environment variables
- [ ] (Optional) Buy custom domain
- [ ] (Optional) Connect PayHere for real payments

---

## 💡 Need Help?

If you get stuck:

1. Make sure Node.js is installed: `node -v`
2. Make sure you ran `npm install`
3. Check that `.env` has correct Supabase keys
4. Make sure you ran the SQL files in Supabase SQL Editor
5. Check the browser console for error messages

---

Made with ❤️ for fasfashion — Sri Lanka

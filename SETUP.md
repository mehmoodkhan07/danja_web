# 📸 Gold Souls Photography - Setup Guide

This guide will help you set up and deploy your premium photography portfolio website.

## 🛠️ Tech Stack
- **Frontend**: Next.js 15 (App Router), TypeScript, Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Backend**: Supabase (Database + Storage)

## 🚀 Getting Started

### 1. Project Initialization
The base project is already set up. To install any missing dependencies, run:
```bash
npm install
```

### 2. Environment Variables
Create a `.env.local` file in the root directory (you can use `.env.local.example` as a template):
```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
ADMIN_PASSWORD=admin123
```

### 3. Supabase Setup
To fully enable the dynamic features, follow these steps in your Supabase dashboard:

#### Create Tables:

**bookings**
```sql
create table bookings (
  id uuid default uuid_generate_v4() primary key,
  created_at timestamptz default now(),
  name text not null,
  email text not null,
  phone text,
  event_type text,
  date date,
  location text,
  message text
);
```

**gallery**
```sql
create table gallery (
  id uuid default uuid_generate_v4() primary key,
  created_at timestamptz default now(),
  image_url text not null,
  category text,
  title text
);
```

**services**
```sql
create table services (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  description text,
  price numeric,
  features text[]
);
```

### 4. Running Locally
Start the development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the result.

## 🎨 Admin Dashboard
Access the admin panel at `/admin`.
- **Default password**: `admin123` (Change this in `src/app/admin/page.tsx` or use environment variables for real auth).

## 📁 Folder Structure
- `src/app`: Contains all pages and routing logic.
- `src/components`: UI components organized by category (layout, sections, chat, ui).
- `src/lib`: Utility functions and Supabase client configuration.
- `public/images`: Static assets like the Hero and Profile images.

---
*Created with ❤️ by Antigravity*

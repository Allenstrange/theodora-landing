# Deployment Guide — Theodora's Landing Page

The project is fully static, so deployment is a 30-second drag-and-drop on Netlify Drop, or a one-click deploy from GitHub on Netlify / Vercel / Cloudflare Pages. Pick whichever you prefer — the project is configured for all three.

---

## Option 1: Netlify Drop (fastest, no signup)

**Best for:** getting a public URL to send your client in under 2 minutes.

1. Open **https://app.netlify.com/drop** in your browser
2. Open File Explorer and navigate to `C:\theodora-landing\`
3. **Drag the entire `theodora-landing` folder** onto the Netlify Drop page
4. Wait ~10 seconds — Netlify will give you a URL like `https://sparkly-tarsier-7b3a91.netlify.app`
5. Open it, sanity-check, then send it to Theodora

That's it. No signup required to deploy. The URL is live the moment the upload finishes.

> **Heads up:** without a Netlify account, the URL is anonymous and could be reclaimed if no one logs in for a while. If you want to keep the URL permanent, claim the site (Netlify will prompt you to create a free account on first visit). Free tier is plenty for a landing page.

---

## Option 2: Netlify via GitHub (cleaner long-term)

**Best for:** if you plan to keep updating the site as the client grows.

### One-time setup
1. Create a free GitHub account if you don't have one
2. Create a new empty repo, e.g. `theodora-landing`
3. From inside the project folder, run:
   ```bash
   git init
   git add .
   git commit -m "Initial landing page for Theodora Opara"
   git branch -M main
   git remote add origin https://github.com/<your-username>/theodora-landing.git
   git push -u origin main
   ```
4. Go to **https://app.netlify.com**, sign up (free), click **"Add new site" → "Import an existing project" → GitHub**, pick the repo
5. Leave build settings blank — Netlify will use the `netlify.toml` in the repo
6. Click **Deploy** — you'll get a URL in ~30 seconds

From then on, every `git push` auto-deploys. You can also claim a free `*.netlify.app` subdomain (e.g. `theodora-opara.netlify.app`) in Site Settings → Domain Management.

---

## Option 3: Vercel (one-click from GitHub)

**Best for:** if you prefer Vercel's UI / dashboard.

1. Push the project to GitHub (same as Option 2, steps 1–3)
2. Go to **https://vercel.com**, sign up free
3. Click **"Add New → Project"**, import the repo
4. Leave everything as default, click **Deploy**
5. Get a URL like `https://theodora-landing.vercel.app`

Vercel will auto-detect it as a static site and use the `vercel.json` config.

---

## Option 4: Cloudflare Pages (fastest global CDN)

**Best for:** if you want the absolute fastest page loads worldwide.

Same flow as Vercel — push to GitHub, connect at **https://pages.cloudflare.com**, deploy. No config file needed; Cloudflare serves static files straight from the root.

---

## Custom domain (optional, later)

Once the client is happy and wants `theodoraopara.com` (or similar):

- **Domain registration:** Namecheap, Porkbun, Google Domains (~₦5,000–10,000/year for a `.com`)
- **DNS:** point the domain to Netlify/Vercel/Cloudflare — all three have free DNS and a 1-page walkthrough
- **SSL:** automatic on all three platforms — nothing to configure

> Don't buy a domain yet. Wait until she's signed off on the design. Domains bought on impulse are the #1 way first-time freelancers waste money.

---

## What to send Theodora

Once you have the URL, send her a short message. Here's a copy-paste template:

> Hi Theodora! 👋
>
> Here's a first look at your landing page: **[your-url]**
>
> Take your time going through it on both phone and laptop. When you've had a look, send me any changes you'd like — colour tweaks, wording, layout, anything at all.
>
> A few things to keep in mind:
> • The photos in the design are placeholders for now. I'll swap in your real photos once you send them over.
> • Anything you want to add or remove, just let me know.
>
> Looking forward to your feedback!

---

## After she sends feedback

Open the project in your editor, make the changes, then:
- **Netlify Drop:** re-drag the folder to the same site URL (it'll update in seconds)
- **Netlify/Vercel/Cloudflare via GitHub:** `git add . && git commit -m "Client feedback round 1" && git push` — the live site updates automatically

That's the whole loop. Welcome to shipping 🚀

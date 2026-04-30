# 🌿 Psychology Practice Website — Deployment Guide
## Dr. [Your Name]

---

## 🔐 YOUR CREDENTIALS — KEEP THIS PRIVATE

| Item | Value |
|---|---|
| **Secret Portal Path** | `/portal-eikmf` |
| **CDN Gate Password** | `gate-10nv6` |
| **Full Portal URL** | `https://yoursite.com/portal-eikmf` |

> ⚠️ Do NOT share the portal path publicly. Do NOT commit this README to a public GitHub repo.
> Store these credentials in a password manager (1Password, Bitwarden, etc.)

---

## 📁 Project Structure

```
psych-site/
├── public/
│   ├── index.html              ← Your main website
│   ├── 404.html                ← Custom not-found page
│   └── portal-eikmf/
│       └── index.html          ← Secure CMS portal (secret path)
├── netlify.toml                ← Netlify config (routing, headers, security)
├── _headers                    ← CDN-level password gate
└── DEPLOYMENT.md               ← This file
```

---

## 🚀 DEPLOYMENT — Step by Step

### Step 1 — Create a GitHub account (if you don't have one)
Go to https://github.com and sign up. It's free.

### Step 2 — Create a new repository
1. Click the **+** icon → **New repository**
2. Name it: `my-psychology-site` (or anything you like)
3. Set it to **Private** ← important
4. Click **Create repository**

### Step 3 — Upload your files
1. Click **uploading an existing file** on the repo page
2. Drag and drop the entire `psych-site` folder contents
3. Click **Commit changes**

### Step 4 — Connect to Netlify
1. Go to https://netlify.com → Sign up free
2. Click **Add new site** → **Import an existing project**
3. Choose **GitHub** → Select your repository
4. Build settings:
   - **Publish directory:** `public`
   - **Build command:** leave blank
5. Click **Deploy site**

Your site goes live in ~30 seconds at a random Netlify URL.

### Step 5 — Enable Netlify Identity (for CMS login)
1. In Netlify dashboard → **Site settings** → **Identity**
2. Click **Enable Identity**
3. Under **Registration** → set to **Invite only** ← critical
4. Under **External providers** → disable all (Google, GitHub, etc.)
5. Save

### Step 6 — Enable the CDN Password Gate
The `_headers` file already sets this up. To activate:
1. Netlify dashboard → **Site settings** → **Access control**
2. Under **Password protection** → enable for path `/portal-eikmf/*`
3. Set password: `gate-10nv6`

### Step 7 — Add your custom domain (optional)
1. Netlify dashboard → **Domain settings** → **Add custom domain**
2. Enter your domain (e.g. `drpriyasharma.com`)
3. Update your domain's DNS nameservers to Netlify's (they'll show you exactly what to set)
4. HTTPS is automatic — Netlify provisions a free SSL certificate

---

## 👥 ROLE-BASED ACCESS SETUP

### Your roles:
| Role | Who | What they can do |
|---|---|---|
| **Admin** | You | Edit everything + manage users + settings |
| **Editor** | Your client | Edit all content sections only |

### How to invite your client (Editor):
1. Go to `https://yoursite.com/portal-eikmf`
2. Enter the CDN gate password: `gate-10nv6`
3. Log in with your admin account
4. Click **Manage Users** in the sidebar
5. Enter their email → select **Editor** → click **Send Invite**
6. They receive an email with a link to set their password
7. Share the portal URL and CDN password with them privately (via WhatsApp, not email)

### What your client (Editor) CAN do:
- Edit homepage headline, subheading, button text
- Update About bio paragraphs and name
- Edit expertise card titles and descriptions
- Update session details and copy
- Change contact links, WhatsApp number, booking URL
- Edit CTA section text

### What your client (Editor) CANNOT do:
- Access the Users panel
- Access Settings
- See or change the portal path
- Add or remove other users
- Touch any code or deployment settings
- See your Netlify account

---

## 🔒 SECURITY LAYERS ACTIVE

```
Anyone visits yoursite.com/portal-eikmf
             ↓
Layer 1: Secret path — bots probe /admin, /login, /wp-admin
         All those return 404. Your path is unknown.
             ↓
Layer 2: CDN password gate — browser popup before page loads
         Password: gate-10nv6
         Wrong password = page never loads
             ↓
Layer 3: Netlify Identity login — email + password
         Only invited users can log in
         Self-registration is disabled
             ↓
Layer 4: Role check — after login
         Editor sees content panels only
         Admin sees everything
             ↓
         CMS dashboard loads
```

---

## ✏️ MAKING CHANGES TO THE WEBSITE

### Via the CMS portal (for your client / non-technical edits):
1. Go to `https://yoursite.com/portal-eikmf`
2. Enter CDN gate password
3. Log in
4. Edit any field → click **Save Changes**

### Via code (for design changes):
1. Edit `public/index.html` in your GitHub repo
2. Commit the change
3. Netlify auto-deploys within 30 seconds

---

## ⚡ PERFORMANCE NOTES

Your site is already optimized for speed:
- Single HTML file = 1 network request for the page
- No JavaScript framework = instant render
- Netlify CDN = served from edge node closest to each visitor
- Static assets cached for 1 year (`Cache-Control: max-age=31536000`)
- HTML cached for 1 hour (always fresh but not re-fetched constantly)

**Expected load time in India:** 400–800ms on a normal connection.
**Can it handle 100 visitors?** Yes. Comfortably handle 100,000+. Static files on a CDN don't have a meaningful traffic ceiling on Netlify's free tier.

---

## 🔄 ROLLBACK (if something breaks)

Netlify keeps every deployment. To roll back:
1. Netlify dashboard → **Deploys**
2. Find the last working deployment
3. Click **Publish deploy**
Site reverts instantly.

---

## 📞 CUSTOMISE THESE BEFORE GOING LIVE

Search `public/index.html` for these placeholders and replace:

- `[Your Name]` → Your actual name (appears in nav, footer, about card)
- `[YN]` → Your initials (placeholder for photo)
- `91XXXXXXXXXX` → Your WhatsApp number with country code
- `https://calendly.com/yourlink` → Your actual Calendly / booking link
- `hello@yourname.com` → Your email address
- `[X]+` → Number of clients you've supported

---

*Generated for deployment on Netlify. All security paths are unique to this project.*

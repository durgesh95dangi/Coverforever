# Firebase Hosting Deployment Guide

## Quick Start (First Time Only)

### Step 1: Install Firebase CLI
`npm install -g firebase-tools`

### Step 2: Login to Firebase
`firebase login`
# Select: your project associated email

### Step 3: Deploy to Firebase Hosting
- Mac/Linux: `bash deploy.sh`
- Windows: `deploy.bat`
- Or manually: `npm run deploy`

## After Deployment

1. Your app is live at: https://scenic-index-457801-p3.web.app
2. Custom domain **coverforever.online** should already be connected
3. Visit https://coverforever.online to verify

## Future Deployments

Just run:
`npm run deploy`

That's it! No other setup needed.

## Troubleshooting

### Google Sign-In not working?
1. Wait 2-3 minutes for domain to propagate
2. Clear browser cache (Ctrl+Shift+Delete)
3. Ensure the domain is added to "Authorized Domains" in the Firebase Auth console.

### Build fails?
Run: `npm install`
Then: `npm run build`

### Want to check deployment status?
Run: `firebase hosting:channels:list`
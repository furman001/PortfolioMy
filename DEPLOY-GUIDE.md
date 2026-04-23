# Next.js Portfolio Deployment Guide (Appwrite + Vercel)

## 1. Vercel CLI Login
```
vercel login
```
- Follow browser prompt, authorize GitHub/Email.

## 2. Production Build Test
```
npm run build
```
- Fix any errors.

## 3. Deploy to Vercel
```
vercel --prod
```
- Select project name (e.g. `smart-ai-portfolio`).
- Uses GitHub for auto-deploys.

## 4. Appwrite Environment (Optional - for dynamic projects)
Create `.env.local`:
```
NEXT_PUBLIC_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
NEXT_PUBLIC_APPWRITE_PROJECT_ID=your_project_id
NEXT_PUBLIC_APPWRITE_DATABASE_ID=your_db_id  
NEXT_PUBLIC_APPWRITE_PROJECTS_COLLECTION_ID=your_collection_id
```
- Get from Appwrite Console (New Project → Settings).
- Redeploy: `vercel --prod`.

## 5. Custom Domain (Optional)
```
vercel --prod domain portfolio.furmanali.com
```

## Live URL
After `vercel --prod`: https://your-project.vercel.app

**Appwrite**: Backend only (cloud.appwrite.io), not for hosting Next.js. Vercel for frontend.

Run commands in new terminal. Ping for issues.

# 🚀 Portfolio Setup Instructions for Yuvraj

## 📋 **Step 1: Install Dependencies**

Run this command in your terminal:

```bash
pnpm install
```

This will install the AI SDK and the OpenCode-compatible provider.

## 🔐 **Step 2: Set Up Environment Variables**

Create a file called `.env.local` in your project root with this content:

```env
# OpenCode free-tier inference (OpenAI-compatible endpoint)
OPENCODE_BASE_URL=https://opencode.ai/inference/openai/v1
OPENCODE_MODEL=mimo-v2.6-flash-free
OPENCODE_API_KEY=your_opencode_api_key_here
OPENCODE_ORG_ID=your_opencode_org_id_here

# Environment
NODE_ENV=development
```

**Replace the placeholder values with your real OpenCode credentials**
(<https://opencode.ai/console/account#api-keys>).

> `.env.local` is listed in `.gitignore`. Do not commit it — the previous
> Mistral key leaked this way and had to be rotated.

## 🎯 **Step 3: Test Locally**

Run the development server:

```bash
pnpm dev
```

Visit `http://localhost:3000` to test your portfolio.

## 🚀 **Step 4: Deploy to Vercel**

1. **Push to GitHub** (if not already done)
2. **Connect to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Add these environment variables (Project → Settings → Environment Variables):
     - `OPENCODE_BASE_URL`
     - `OPENCODE_MODEL`
     - `OPENCODE_API_KEY`
     - `OPENCODE_ORG_ID`
3. **Deploy!**

## ✅ **What's Been Updated:**

- ✅ **Personal Information**: Yuvraj Singh, 22, Gurugram
- ✅ **Contact Details**: Email, phone, LinkedIn, GitHub, Instagram
- ✅ **AI Personality**: Customized with your background and experience
- ✅ **API Integration**: Switched from OpenAI to Mistral AI, then to OpenCode's free `mimo-v2.6-flash-free` model (the Mistral key expired)
- ✅ **Professional Experience**: All your internships and projects
- ✅ **Skills**: Data science, AI, machine learning focus

## 🎨 **Next Steps:**

1. **Add your projects** (I'll help you with this)
2. **Customize colors** (if desired)
3. **Add your own logo** (when ready)
4. **Test the AI chat** functionality

## 🔧 **Troubleshooting:**

If you see linter errors about missing modules:
1. Make sure you ran `pnpm install`
2. Restart your development server
3. The errors should disappear after installation

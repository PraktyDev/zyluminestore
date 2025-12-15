# Zylumine Store

An AI-powered modern e-commerce platform built with Next.js 15, React 19, Tailwind CSS, and Shadcn UI.

## Features

- **Storefront**: Responsive product listing, details, and filtering.
- **Cart & Checkout**: Persistent cart, multi-step checkout, and payment integration (Paystack).
- **User Dashboard**: Order history, profile management, and wishlist.
- **Admin Dashboard**: Comprehensive admin panel for products, orders, and analytics.
- **AI Integration**:
  - **Genie Chat**: AI assistant for shopping advice.
  - **Size Recommender**: AI-powered sizing tool.
  - **Outfit Generator**: Smart outfit suggestions.
  - **Personalized Recommendations**: Context-aware product suggestions.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS + Shadcn UI
- **State Management**: Zustand
- **Forms**: React Hook Form + Zod
- **Database**: Prisma (PostgreSQL ready)
- **AI**: Vercel AI SDK (OpenAI)
- **Payments**: Paystack

## Getting Started

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Set up environment variables**:
   Copy `.env.example` to `.env` (if provided) or set:

   ```bash
   DATABASE_URL="postgresql://..."
   AUTH_SECRET="your-secret"
   RESEND_API_KEY="re_..."
   OPENAI_API_KEY="sk-..."
   NEXT_PUBLIC_PAYSTACK_KEY="pk_test_..."
   NEXT_PUBLIC_APP_URL="http://localhost:3000"
   ```

3. **Run the development server**:

   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

## Project Structure

- `src/app`: App Router pages and API routes.
- `src/components`: Reusable UI components.
- `src/lib`: Utilities and configuration.
- `src/store`: Zustand state stores.
- `src/types`: TypeScript definitions.

## License

MIT

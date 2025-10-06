# IE Global Website

A modern, responsive website built with Next.js 15, React 19, and Tailwind CSS. This project showcases IE Global's services and capabilities with a beautiful, performant user interface.

## Features

- ⚡ **Next.js 15** with App Router and Turbopack
- ⚛️ **React 19** with latest features
- 🎨 **Tailwind CSS 4** for styling
- 🎭 **Framer Motion** for animations
- 📝 **React Hook Form** with Zod validation
- 🎯 **TypeScript** for type safety
- 🔍 **ESLint** for code quality

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build the application for production
- `npm run start` - Start the production server
- `npm run lint` - Run ESLint for code quality checks

## Project Structure

```
src/
├── app/                 # Next.js App Router
│   ├── globals.css     # Global styles
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Home page
└── components/         # React components
    ├── Capabilities.tsx
    ├── Contact.tsx
    ├── Footer.tsx
    ├── Header.tsx
    ├── Hero.tsx
    ├── PerformanceAccessibility.tsx
    ├── PerformanceOrb.tsx
    ├── ProblemOutcome.tsx
    ├── RealResults.tsx
    ├── ScaleFramework.tsx
    └── Services.tsx
```

## Technologies Used

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Forms**: React Hook Form + Zod
- **Icons**: Lucide React

## Deployment

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

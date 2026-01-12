# AGENTS.md

This file provides guidelines for agentic coding assistants working in this repository.

## Build, Lint, and Test Commands

- `npm run dev` - Start development server (http://localhost:3000)
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

**Note**: This project does not currently have tests configured. When adding tests, ensure you add the appropriate test runner script to package.json.

## Project Overview

- **Framework**: Next.js 16.1.1 (App Router)
- **React Version**: 19.2.3
- **Language**: TypeScript (strict mode enabled)
- **Styling**: Tailwind CSS v4
- **Build Tool**: Next.js built-in bundler
- **Linting**: ESLint with eslint-config-next

## Code Style Guidelines

### File Structure
- Use Next.js App Router structure under `app/` directory
- Component files should be `.tsx` for React components with JSX
- Pure TypeScript files use `.ts` extension
- Layout files go in `app/layout.tsx`, page files in `app/page.tsx`

### Imports and Type Definitions
- Use double quotes for imports: `import Component from "./component"`
- Use `import type` for type-only imports: `import type { Metadata } from "next"`
- Prefer named imports over default imports where possible
- Use `@/*` alias for imports from root (configured in tsconfig)

### TypeScript Conventions
- Always use explicit type annotations for component props
- Define component props interfaces using `Readonly<{...}>` pattern
- Use `React.ReactNode` for children props type
- TypeScript strict mode is enabled - type everything properly
- Export types when they may be reused: `export const metadata: Metadata`

### Component Patterns
- Use functional components with TypeScript prop typing
- Export components as default: `export default function ComponentName()`
- Props type should be defined inline or above component
- Always provide `alt` text for images
- Use semantic HTML elements (main, h1, p, a, etc.)

### Naming Conventions
- Components: PascalCase (`Home`, `RootLayout`)
- Functions/Variables: camelCase (`geistSans`, `nextConfig`)
- Constants: camelCase or UPPER_SNAKE_CASE for truly global constants
- CSS variables: kebab-case with prefix (`--font-geist-sans`)
- Files: kebab-case for non-component files

### Styling with Tailwind CSS
- Use Tailwind CSS utility classes via `className` prop
- Prefer inline classes over separate CSS files
- Use responsive prefixes (sm:, md:, lg:, xl:) when needed
- Dark mode support: use `dark:` prefix for dark mode styles
- Color palette: use zinc scale for neutral colors
- Backgrounds: `bg-black`, `bg-white`, `bg-zinc-50`
- Text colors: `text-black`, `text-zinc-600`, `dark:text-zinc-50`
- Spacing: use spacing scale (p-4, py-32, px-16, etc.)

### Error Handling
- TypeScript strict mode catches most errors at compile time
- No try-catch patterns observed in current codebase
- When adding error handling, use TypeScript error types

### Configuration Files
- ESLint config: `eslint.config.mjs` using Next.js recommended rules
- TypeScript config: `tsconfig.json` with strict mode and path aliases
- Tailwind: Using Tailwind v4 with `@theme inline` directive
- Next.js: Config in `next.config.ts` using TypeScript

### General Guidelines
- Keep components focused and single-purpose
- Use semantic HTML elements where possible
- Maintain accessibility: proper alt text, semantic tags, aria attributes
- Dark mode: use `dark:` classes for dark mode support
- Use `target="_blank"` and `rel="noopener noreferrer"` for external links
- Image components: use Next.js Image component, provide width/height/priority as needed
- Responsive design: use Tailwind responsive prefixes for mobile-first approach
- Font configuration: Use next/font/google for optimized font loading

## When Making Changes
1. Run `npm run lint` before committing to ensure code quality
2. Run `npm run build` to verify production build works
3. Follow existing patterns in similar files for consistency
4. Test changes in development server with `npm run dev`

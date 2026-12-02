# Lumé Beauty Studio

A premium, responsive beauty studio website built as a reusable
commercial template for beauty and wellness businesses.

## Overview

This project is a fictional business demonstration designed to
showcase modern web development, accessibility, responsive design,
and a reusable component architecture.

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Motion
- Lucide React

## Features

- Responsive navigation
- Animated hero section
- Reusable UI components
- Centralized business configuration
- Optimized images
- Custom design system
- Basic SEO metadata
- Accessible navigation

## Getting Started

Install dependencies:

    npm install

Start the development server:

    npm run dev

Open http://localhost:3000 in your browser.

## Production Build

    npm run build
    npm run start

## Code Quality

    npx eslint .
    npx tsc --noEmit

## Customization

Business information is managed in:

    src/config/site.ts

Brand colors and design tokens are defined in:

    src/app/globals.css

## Project Status

Currently under development.

## Disclaimer

Lumé Beauty Studio is a fictional business created for commercial
demonstration purposes.

## Performance Baseline

Lighthouse Mobile - Day 1

- Performance: 93
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP: 0.8s
- LCP: 3.2s
- TBT: 40ms
- CLS: 0
- Speed Index: 0.8s

## Technical Debt

- Improve Largest Contentful Paint to 2.5s or less.
- Review hero image transfer size.
- Evaluate unused JavaScript.
- Repeat Lighthouse audits after completing all sections.
- Validate performance in the deployed environment.
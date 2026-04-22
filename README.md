# My Portfolio

![App Preview](https://imgix.cosmicjs.com/60584bc0-3e6e-11f1-b7e6-c3e04a3e1e43-autopilot-photo-1522071820081-009f0129c71c-1776877920886.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A modern, responsive developer portfolio built with Next.js 16 and Cosmic CMS.

## Features

- 🎨 Modern, responsive design with gradient accents
- 💼 Dynamic projects showcase with image galleries
- 🛠️ Skills organized by category with proficiency levels
- 🏢 Work experience timeline
- 📱 Fully mobile responsive
- ⚡ Server-side rendering for optimal performance
- 🔒 TypeScript with strict typing

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69e900ee6323a358bfc51dcb&clone_repository=69e902076323a358bfc51e0c)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a developer portfolio with projects (including screenshots, tech stack, and live URLs), skills, and work experience.
>
> User instructions: A developer portfolio with projects, skills, work experience, and contact info"

### Code Generation Prompt

> Build a Next.js application for a creative portfolio called "My Portfolio". The content is managed in Cosmic CMS with the following object types: projects, skills, work-experience. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: A developer portfolio with projects, skills, work experience, and contact info

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- Cosmic CMS
- Bun

## Getting Started

### Prerequisites

- Bun installed
- Cosmic account with the bucket configured

### Installation

```bash
bun install
bun run dev
```

## Cosmic SDK Examples

```typescript
// Fetch all projects
const { objects } = await cosmic.objects
  .find({ type: 'projects' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1);
```

## Cosmic CMS Integration

This app uses three content types: projects, skills, and work-experience.

## Deployment

Deploy to Vercel or Netlify. Set environment variables: `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, `COSMIC_WRITE_KEY`.

<!-- README_END -->
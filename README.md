# Dentora

Dentora is a modern dental clinic website built with Next.js and React. It showcases a polished multi-page experience for a dental practice, including a homepage, about page, services page, blog section, contact page, FAQs, testimonials, and a responsive navigation system.

## Features

- Responsive landing page with a hero section, service highlights, about section, testimonials, call-to-action, and blog cards
- Dedicated pages for About, Services, Blog, and Contact
- Mobile-friendly header navigation with a hamburger menu
- Clean and modern UI styled with Tailwind CSS
- Contact form interface with service selection and FAQ accordion content
- Optimized image handling using Next.js Image

## Tech Stack

- Next.js 16.3.0
- React 19.2.8
- Tailwind CSS 4
- @remixicon/react for icons
- Swiper for the testimonials carousel
- ESLint with Next.js configuration

## Project Structure

- app/ - App Router pages, layout, and global styles
- components/ - Reusable UI components such as the header, footer, cards, forms, and testimonials
- data/data.js - Centralized content for navigation, services, testimonials, blog posts, FAQs, and contact details
- public/images/ - Static images and icons used across the site

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open your browser at:

   ```text
   http://localhost:3000
   ```

## Available Scripts

- npm run dev - Start the local development server
- npm run build - Create a production build
- npm run start - Start the production server
- npm run lint - Run ESLint checks

## Customizing Content

Most of the site content is managed in data/data.js, making it easy to update:

- navigation links
- services
- testimonials
- blog posts
- FAQs
- contact information

## Screenshot

![Dentora website preview](public/Screenshot.png)

## Author

- Name: Mohmj
- GitHub: https://github.com/Mohm-j

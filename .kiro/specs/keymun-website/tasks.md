# Implementation Plan: KeyMUN Website

## Overview

This implementation plan breaks down the KeyMUN static conference website with integrated CMS into discrete, actionable coding tasks. The site will be built using Astro 5.x (TypeScript) with Decap CMS for content management, deployed to Netlify. The implementation follows an incremental approach: project setup, core infrastructure, content collections, UI components, pages, CMS configuration, styling, testing, and deployment.

## Tasks

- [x] 1. Initialize project structure and dependencies
  - Create new Astro project with TypeScript template
  - Install core dependencies (Astro, Decap CMS, Zod)
  - Set up directory structure (src/, public/, tests/)
  - Configure TypeScript (tsconfig.json)
  - Configure Astro (astro.config.mjs)
  - Create .gitignore with appropriate exclusions
  - Initialize Git repository
  - _Requirements: 12.3, 12.4_

- [x] 2. Define content collection schemas
  - [x] 2.1 Create content collection configuration file (src/content/config.ts)
    - Import defineCollection and z from Astro
    - Define committee collection schema with all fields (name, shortName, topic, description, agendaDocument, level, capacity, order, published, featured)
    - Define secretariat collection schema with all fields (name, position, photo, email, order, tier, published)
    - Define schedule collection schema with all fields (title, date, startTime, endTime, location, eventType, description, published)
    - Export collections object
    - _Requirements: 2.4, 3.4, 7.3_
  
  - [ ]* 2.2 Write unit tests for content schemas
    - Test valid committee data passes validation
    - Test missing required fields are rejected
    - Test invalid email format is rejected
    - Test invalid time format (startTime/endTime) is rejected
    - Test out-of-range values are rejected
    - Test enum violations are rejected
    - _Requirements: 2.4, 3.4, 7.3_

- [x] 3. Create site configuration and data files
  - [x] 3.1 Create site configuration JSON (src/data/site.json)
    - Define siteName, tagline, eventDates structure
    - Define contact information structure (email, phone, address)
    - Define social media links structure
    - Define registration configuration (isOpen, deadline, externalUrl)
    - Define logo configuration (light, dark, alt)
    - _Requirements: 9.2, 15.1_
  
  - [x] 3.2 Create navigation configuration (src/data/navigation.json)
    - Define navigation items array with labels and hrefs
    - _Requirements: 11.1, 11.2_

- [x] 4. Build core layout components
  - [x] 4.1 Create BaseLayout component (src/layouts/BaseLayout.astro)
    - Define Props interface (title, description, ogImage, noindex)
    - Implement HTML document structure with head and body
    - Add meta tags for SEO (title, description, viewport)
    - Add Open Graph and Twitter Card meta tags
    - Import and apply global CSS
    - Add favicon links
    - _Requirements: 4.5, 10.1, 10.2, 12.5_
  
  - [x] 4.2 Create PageLayout component (src/layouts/PageLayout.astro)
    - Define Props interface (title, description, currentPage)
    - Wrap content with BaseLayout
    - Add Header component slot
    - Add main content slot
    - Add Footer component slot
    - _Requirements: 11.1_

- [x] 5. Implement global styling system
  - [x] 5.1 Create CSS reset (src/styles/reset.css)
    - Implement modern CSS reset/normalize
    - _Requirements: 10.4_
  
  - [x] 5.2 Create global styles with design tokens (src/styles/global.css)
    - Define CSS custom properties for color palette (primary blues, accent colors, neutrals, semantic colors)
    - Define typography variables (font stacks, type scale, line heights, font weights)
    - Define spacing system (8-point grid)
    - Define shadow system (elevation levels)
    - Define border radius variables
    - Define breakpoint variables
    - Define transition and animation variables
    - _Requirements: 10.1, 10.2, 10.4_
  
  - [x] 5.3 Create typography styles (src/styles/typography.css)
    - Define heading classes (.heading-1 through .heading-5)
    - Define body text classes (.body, .body-large)
    - Apply font families and scales
    - _Requirements: 10.2_

- [x] 6. Build Header component
  - [x] 6.1 Create Header component (src/components/Header.astro)
    - Define Props interface (currentPage)
    - Import site configuration for logo
    - Render logo with link to homepage
    - Render navigation menu from navigation.json
    - Highlight active page based on currentPage prop
    - Implement responsive layout (desktop horizontal, mobile preparation)
    - Add sticky header behavior with CSS
    - _Requirements: 4.5, 11.1, 11.2, 11.4, 15.2, 15.3_
  
  - [x] 6.2 Add mobile hamburger menu functionality
    - Create hamburger button for mobile viewports
    - Add mobile menu styles (hidden by default, shown when toggled)
    - Implement CSS-only toggle or minimal JavaScript
    - _Requirements: 11.5_

- [x] 7. Build Footer component
  - [x] 7.1 Create Footer component (src/components/Footer.astro)
    - Import site configuration for contact and social data
    - Create three-column layout (desktop) / stacked (mobile)
    - Column 1: Logo and tagline
    - Column 2: Quick links (navigation)
    - Column 3: Contact information
    - Add social media icon links
    - Add copyright notice
    - _Requirements: 9.1, 9.3, 9.4, 9.5_

- [x] 8. Create reusable UI components
  - [x] 8.1 Create CTAButton component (src/components/CTAButton.astro)
    - Define Props interface (text, href, variant)
    - Render styled button/link element
    - Support primary and secondary variants
    - Add hover and focus styles
    - _Requirements: 4.4_
  
  - [x] 8.2 Create Hero component (src/components/Hero.astro)
    - Define Props interface (title, subtitle, backgroundImage, ctaText, ctaLink)
    - Render large headline with event dates
    - Render subtitle/tagline
    - Render CTA button using CTAButton component
    - Add background image or gradient support
    - Implement responsive typography scaling
    - _Requirements: 4.2_
  
  - [x] 8.3 Create CommitteeCard component (src/components/CommitteeCard.astro)
    - Define Props interface (name, shortName, topic, description, level, slug, featured)
    - Render card with shadow and border
    - Display name, topic, truncated description
    - Add color-coded level indicator (beginner/intermediate/advanced)
    - Add featured badge if applicable
    - Add "Read more" link to detail page
    - Implement hover elevation effect
    - _Requirements: 5.2, 5.3_
  
  - [x] 8.4 Create SecretariatCard component (src/components/SecretariatCard.astro)
    - Define Props interface (name, position, photo, email, bioExcerpt, tier)
    - Render card with photo (circular or rounded)
    - Display placeholder avatar if no photo provided
    - Display name and position
    - Add position badge/tier indicator
    - Add optional email contact link
    - Display bio excerpt
    - _Requirements: 6.2, 6.4_
  
  - [x] 8.5 Create ScheduleTimeline component (src/components/ScheduleTimeline.astro)
    - Define Props interface (events array, groupByDate)
    - Render vertical timeline structure
    - Group events by date if groupByDate is true
    - Display date markers
    - Render event cards with time, title, location, description
    - Color-code by eventType (session, social, ceremony, break)
    - Implement collapsible day sections
    - _Requirements: 7.1, 7.4, 7.5_

- [x] 9. Implement sample content files
  - [x] 9.1 Create sample committee markdown files
    - Create 2-3 sample committee entries in src/content/committees/
    - Include all required frontmatter fields
    - Add markdown body content for committee overview
    - _Requirements: 2.1, 2.2, 2.3, 2.4_
  
  - [x] 9.2 Create sample secretariat markdown files
    - Create 3-4 sample secretariat member entries in src/content/secretariat/
    - Include all required frontmatter fields
    - Add markdown body content for biography
    - _Requirements: 3.1, 3.2, 3.3, 3.4_
  
  - [x] 9.3 Create sample schedule markdown files
    - Create 5-6 sample schedule entries in src/content/schedule/
    - Cover all three conference days (Oct 2-4)
    - Include variety of eventTypes
    - _Requirements: 7.1, 7.2, 7.3, 7.4_
  
  - [x] 9.4 Add placeholder assets
    - Add placeholder logo SVG to public/images/
    - Add placeholder avatar SVG to public/images/
    - Add placeholder logo-dark variant
    - _Requirements: 15.1, 15.4_

- [x] 10. Build page templates
  - [x] 10.1 Create homepage (src/pages/index.astro)
    - Import and use PageLayout
    - Add Hero section with event branding
    - Add "About KeyMUN" content section
    - Query and display featured committees (3-4 cards)
    - Add key dates overview section
    - Add registration CTA
    - _Requirements: 4.1, 4.2, 4.3, 4.4_
  
  - [x] 10.2 Create committees index page (src/pages/committees/index.astro)
    - Import and use PageLayout
    - Query all published committees from content collection
    - Render committees in grid layout using CommitteeCard
    - Sort committees by order field
    - Highlight featured committees
    - _Requirements: 5.1, 5.2, 5.3_
  
  - [x] 10.3 Create dynamic committee detail page (src/pages/committees/[slug].astro)
    - Implement getStaticPaths() to generate routes from committee collection
    - Filter only published committees
    - Render committee name, topic, full description
    - Display level indicator
    - Add agenda document download link if available
    - Render markdown body content
    - _Requirements: 5.4_
  
  - [x] 10.4 Create secretariat page (src/pages/secretariat.astro)
    - Import and use PageLayout
    - Query all published secretariat members from content collection
    - Sort members by tier and order (hierarchical display)
    - Render in grid layout using SecretariatCard
    - _Requirements: 6.1, 6.2, 6.3_
  
  - [x] 10.5 Create schedule page (src/pages/schedule.astro)
    - Import and use PageLayout
    - Query all published schedule entries from content collection
    - Sort entries chronologically by date and startTime
    - Pass to ScheduleTimeline component with groupByDate enabled
    - _Requirements: 7.1, 7.4, 7.5_
  
  - [x] 10.6 Create registration page (src/pages/registration.astro)
    - Import and use PageLayout
    - Display registration deadlines from site.json
    - Display eligibility criteria (static content)
    - Add external form link/button using CTAButton
    - Add FAQ section
    - Display contact information for queries
    - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5_
  
  - [x] 10.7 Create contact page (src/pages/contact.astro)
    - Import and use PageLayout
    - Display contact information from site.json
    - Display social media links
    - Add optional embedded map placeholder
    - _Requirements: 9.1, 9.3_
  
  - [x] 10.8 Create custom 404 page (src/pages/404.astro)
    - Import and use PageLayout
    - Display friendly error message
    - Add link back to homepage using CTAButton
    - _Requirements: 12.1_

- [x] 11. Configure Decap CMS
  - [x] 11.1 Create CMS configuration file (public/admin/config.yml)
    - Configure backend (git-gateway)
    - Set media folder paths
    - Set publish mode (editorial_workflow)
    - Define committees collection with all fields and widgets
    - Define secretariat collection with all fields and widgets
    - Define schedule collection with all fields and widgets
    - Define site settings file collection
    - Add field validation patterns (email, time format)
    - _Requirements: 1.1, 1.3, 2.1, 2.2, 2.3, 2.4, 3.1, 3.2, 3.3, 3.4, 7.2, 7.3, 8.2, 9.2, 9.4, 13.2, 13.3_
  
  - [x] 11.2 Create CMS admin entry point (public/admin/index.html)
    - Create HTML file with meta tags
    - Include Netlify Identity widget script
    - Include Decap CMS script
    - Add optional preview style registration
    - _Requirements: 1.1, 1.2_

- [x] 12. Add responsive design implementation
  - [x] 12.1 Implement mobile-first responsive layouts for all components
    - Add media queries for breakpoints (sm, md, lg, xl)
    - Adjust Header for mobile (hamburger menu)
    - Adjust Footer for mobile (stacked layout)
    - Adjust Hero for mobile (smaller typography)
    - Adjust grid layouts for mobile (single column)
    - Test all pages on mobile viewport
    - _Requirements: 10.3, 10.4, 11.5_

- [x] 13. Checkpoint - Verify core functionality
  - Build the project and verify no errors
  - Test navigation between all pages
  - Verify content displays correctly from sample markdown files
  - Check responsive behavior on different viewport sizes
  - Ensure all tests pass, ask the user if questions arise.

- [x] 14. Configure deployment settings
  - [x] 14.1 Create Netlify configuration (netlify.toml)
    - Set build command and publish directory
    - Configure Node version
    - Add redirects for admin panel
    - Add security headers
    - Add cache headers for static assets
    - _Requirements: 12.3, 12.4, 12.5_
  
  - [x] 14.2 Create environment configuration
    - Document required environment variables
    - Create .env.example file
    - _Requirements: 12.3_

- [ ]* 15. Set up testing infrastructure
  - [ ]* 15.1 Configure Vitest for unit testing
    - Install Vitest and testing dependencies
    - Create vitest.config.ts
    - Add test scripts to package.json
    - _Requirements: 12.1_
  
  - [ ]* 15.2 Configure Playwright for E2E testing
    - Install Playwright
    - Create playwright.config.ts
    - Set up test directory structure
    - Add E2E test scripts to package.json
    - _Requirements: 12.1_
  
  - [ ]* 15.3 Set up Lighthouse CI
    - Install @lhci/cli
    - Create .lighthouserc.json configuration
    - Configure performance, accessibility, SEO assertions
    - Add lighthouse script to package.json
    - _Requirements: 12.2_

- [ ]* 16. Write automated tests
  - [ ]* 16.1 Write build validation tests
    - Test build completes successfully
    - Test expected HTML files exist in dist/
    - Test assets are copied correctly
    - _Requirements: 12.1_
  
  - [ ]* 16.2 Write component rendering tests
    - Snapshot test for Header component
    - Snapshot test for Footer component
    - Snapshot test for CommitteeCard component
    - Snapshot test for Hero component
    - _Requirements: 10.1, 10.2, 10.4_
  
  - [ ]* 16.3 Write accessibility tests
    - Test homepage for WCAG violations using axe-core
    - Test committees page for WCAG violations
    - Test keyboard navigation on interactive elements
    - _Requirements: 10.1, 10.2, 10.3_
  
  - [ ]* 16.4 Write E2E navigation tests
    - Test navigation from homepage to all pages
    - Test page load times under 3 seconds
    - Test mobile hamburger menu functionality
    - _Requirements: 11.3, 11.5, 12.2_

- [x] 17. Create documentation
  - [x] 17.1 Write comprehensive README.md
    - Project overview and purpose
    - Prerequisites and system requirements
    - Installation instructions
    - Development server commands
    - Build commands
    - Deployment instructions
    - Project structure explanation
    - _Requirements: 14.1, 14.2_
  
  - [x] 17.2 Create CMS user guide
    - How to access the admin panel
    - How to add new committees
    - How to update secretariat members
    - How to manage schedule entries
    - How to upload images
    - How to update site settings
    - _Requirements: 14.2, 14.3, 14.4_
  
  - [x] 17.3 Create troubleshooting guide
    - Common build errors and solutions
    - CMS authentication issues
    - Image upload problems
    - Deploy failures
    - _Requirements: 14.5_

- [x] 18. Implement client-side enhancements
  - [x] 18.1 Add committee filtering and search
    - Add filter dropdown for committee level
    - Add client-side search input
    - Implement filtering logic with minimal JavaScript
    - Update committees index page with filter UI
    - _Requirements: 5.3_
  
  - [x] 18.2 Add smooth scroll behavior
    - Implement smooth scrolling for anchor links
    - Add back-to-top button in footer
    - _Requirements: 10.4_

- [x] 19. Optimize performance
  - [x] 19.1 Optimize images
    - Configure Astro Image component for responsive images
    - Add proper width/height attributes
    - Implement lazy loading for below-fold images
    - _Requirements: 12.2, 15.1_
  
  - [x] 19.2 Optimize CSS delivery
    - Inline critical CSS in BaseLayout
    - Configure Astro to minimize CSS bundles
    - _Requirements: 12.2_
  
  - [x] 19.3 Add font optimization
    - Configure font-display: swap for web fonts
    - Consider self-hosting fonts
    - _Requirements: 12.2_

- [x] 20. Final verification checkpoint
  - Run full build and verify no errors or warnings
  - Run all tests (unit, E2E, accessibility, performance)
  - Verify all pages render correctly
  - Test CMS functionality (login, create, edit, delete content)
  - Verify responsive design on mobile, tablet, desktop
  - Check all links and navigation work correctly
  - Verify images display with proper alt text
  - Run Lighthouse audit and achieve 90+ scores
  - Review documentation for accuracy and completeness
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional testing and optimization tasks that can be skipped for faster MVP delivery
- Each task references specific requirements for traceability
- Checkpoints (tasks 13, 20) ensure incremental validation and provide opportunities to address issues
- The implementation uses TypeScript with Astro for static site generation
- No property-based testing is included as this is a UI-focused static site without complex business logic
- Testing focuses on build validation, component snapshots, accessibility, and E2E workflows
- CMS integration is tested through E2E tests and manual verification
- Performance optimization is built-in through Astro's static generation approach

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1"] },
    { "id": 1, "tasks": ["2.1", "3.1", "3.2"] },
    { "id": 2, "tasks": ["2.2", "4.1", "5.1", "5.2", "5.3"] },
    { "id": 3, "tasks": ["4.2", "8.1"] },
    { "id": 4, "tasks": ["6.1", "7.1", "8.2", "8.3", "8.4", "8.5"] },
    { "id": 5, "tasks": ["6.2", "9.1", "9.2", "9.3", "9.4"] },
    { "id": 6, "tasks": ["10.1", "10.2", "10.4", "10.5", "10.6", "10.7", "10.8"] },
    { "id": 7, "tasks": ["10.3", "11.1", "11.2", "12.1"] },
    { "id": 8, "tasks": ["13", "14.1", "14.2", "15.1", "15.2", "15.3"] },
    { "id": 9, "tasks": ["16.1", "16.2", "16.3", "16.4", "17.1", "17.2", "17.3", "18.1", "18.2"] },
    { "id": 10, "tasks": ["19.1", "19.2", "19.3"] },
    { "id": 11, "tasks": ["20"] }
  ]
}
```

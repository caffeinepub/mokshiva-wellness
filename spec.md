# Mokshiva Wellness

## Current State
New project. Empty workspace with no existing app files.

## Requested Changes (Diff)

### Add
- Full multi-page wellness website with the following pages:
  - **Home**: Hero section (lotus/wellness imagery, headline, CTA), services carousel (yoga, acupuncture), shop teasers (ghee, millets, mats), testimonials, newsletter signup
  - **About**: Brand story, mission, team, Hyderabad studio info
  - **Services**: Yoga classes and acupuncture sessions with booking capability
  - **Shop**: Product grid for organic products (ghee, millets, yoga mats) with cart functionality
  - **Classes**: Schedule/timetable for yoga classes
  - **Blog**: Article listing and article detail pages
  - **Contact**: Contact form, studio address (Hyderabad), map placeholder
- Responsive navigation with mobile hamburger menu
- Chakra-inspired icon set throughout
- Serene CSS animations (fade-in, gentle pulse, scroll reveals)
- Cart state management for shop
- Class booking flow (select class, submit booking)
- Backend: products, classes/schedule, blog posts, bookings, contact messages

### Modify
- Nothing (new project)

### Remove
- Nothing (new project)

## Implementation Plan
1. Generate Motoko backend with: products CRUD, class schedules, blog posts, bookings (yoga + acupuncture), contact form submissions
2. Select stripe component for payments (shop checkout)
3. Build React frontend with React Router for multi-page navigation
4. Implement all 7 pages with sample content
5. Add responsive design, animations, chakra icons
6. Wire shop cart to backend products, bookings to class schedule

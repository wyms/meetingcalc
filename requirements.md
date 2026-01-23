# MeetingCost Calculator - MVP Requirements

## Problem Statement
Organizations waste money on inefficient meetings but can't visualize the cost in real-time. There's no easy way to see how much a meeting actually costs when you factor in everyone's salaries.

## Viral Hook
- Drop in salary ranges and hit start - watch a dollar counter tick up during your meeting
- Screenshot-worthy moments ("This standup just cost $347")
- Share meeting cost summaries
- Taps into widespread frustration with meeting culture

## MVP Features

### Core Features (Must Have)
1. **Real-time Cost Calculator**
   - Add participants with salary/hourly rate
   - Start/stop timer
   - Live updating cost counter
   - Visual display of cost per second/minute

2. **Participant Management**
   - Add multiple participants
   - Support both annual salary and hourly rate input
   - Remove participants
   - Quick presets for common role types (e.g., "Junior Dev - $70k", "Senior Manager - $150k")

3. **Meeting Timer**
   - Start/pause/stop functionality
   - Visual timer display
   - Elapsed time tracking
   - Auto-calculate cost based on elapsed time

4. **Shareable Results**
   - Generate summary of meeting cost
   - Show: total cost, duration, participants, cost per minute
   - Screenshot-friendly format
   - Copy to clipboard functionality

### Nice to Have (Post-MVP)
- Calendar integration
- Weekly/monthly meeting cost summaries
- Team templates
- Cost comparison charts
- Browser extension for calendar apps
- "Meeting efficiency score"

## User Flow

### Primary Flow
1. User lands on homepage
2. Sees clean interface with "Calculate Meeting Cost" CTA
3. Clicks "Add Participant" or uses presets
4. Enters salary/rate for each participant
5. Clicks "Start Meeting"
6. Watches cost counter tick up in real-time
7. Clicks "End Meeting" when done
8. Sees summary screen with shareable results
9. Can screenshot or copy summary link

### Quick Start Flow
1. User lands on homepage
2. Uses quick presets (e.g., "5 Engineers at $100k avg")
3. Immediately starts timer
4. Shares screenshot on social media

## Technical Architecture

### Tech Stack
- **Frontend**: Vanilla HTML/CSS/JavaScript (keep it simple for MVP)
- **Styling**: Modern CSS with CSS Grid/Flexbox
- **State Management**: Simple JavaScript object
- **Storage**: LocalStorage for presets/history (no backend needed for MVP)
- **Deployment**: Static hosting (Netlify/Vercel/GitHub Pages)

### No Backend Required for MVP
- All calculations client-side
- No user accounts needed
- No database required
- Shareable links can be done via URL parameters or just encourage screenshots

## Design Principles

### Visual Design
- **Clean, minimal interface**
- **Large, readable numbers** for the cost counter
- **Professional color scheme** (corporate blues/greens, avoid too playful)
- **Screenshot-worthy** layouts
- **Mobile responsive**

### UX Principles
- Zero friction - works immediately without signup
- Fast - no page loads or delays
- Obvious - no tutorial needed
- Shareable - results are visually impressive

## Key Metrics to Track (Post-Launch)
- Time on page
- Number of meetings calculated
- Screenshot/share actions
- Return visitors
- Viral coefficient (shares per user)

## Development Phases

### Phase 1: Core Calculator (Days 1-2)
- Basic HTML structure
- Participant input form
- Timer functionality
- Cost calculation logic
- Real-time counter display

### Phase 2: Polish & Sharing (Day 3)
- Responsive design
- Summary screen
- Copy/share functionality
- Preset role templates
- Visual polish

### Phase 3: Launch Prep (Day 4)
- SEO optimization
- Social media preview images
- Performance optimization
- Analytics integration
- Deploy to production

## Success Criteria for MVP
- [ ] Can add participants with salary/hourly rate
- [ ] Timer starts/stops correctly
- [ ] Cost updates in real-time (smooth animation)
- [ ] Summary screen shows accurate total cost
- [ ] Works on mobile and desktop
- [ ] Loads in under 2 seconds
- [ ] Looks professional enough to share on LinkedIn
- [ ] No bugs in core flow

## Example Use Cases

### Use Case 1: Startup Standup
- 8 engineers at $90k average
- 30-minute daily standup
- Shows: "$173 meeting cost"
- Screenshot shared in Slack with caption "Our daily standup costs $173 each time"

### Use Case 2: Executive Strategy Meeting
- 2 C-levels ($250k each), 3 VPs ($180k each), 5 managers ($120k each)
- 2-hour meeting
- Shows: "$1,247 meeting cost"
- Shared on LinkedIn: "Just calculated our strategy meeting cost..."

### Use Case 3: All-Hands Meeting
- 50 employees, average $85k
- 1-hour meeting
- Shows: "$2,042 meeting cost"
- CEO shares: "This is why we keep all-hands to 30 minutes"

## Non-Functional Requirements
- **Performance**: Page load < 2s, counter updates smooth (60fps)
- **Accessibility**: Keyboard navigable, screen reader friendly
- **Browser Support**: Modern browsers (Chrome, Firefox, Safari, Edge)
- **Mobile**: Fully responsive, touch-friendly
- **SEO**: Proper meta tags, semantic HTML
- **Analytics**: Track key user actions

## Out of Scope for MVP
- User accounts
- Saving meeting history to cloud
- Calendar integration
- Team collaboration features
- Payment/premium features
- Email notifications
- API integrations
- Multi-language support
- Dark mode (unless trivial to add)

## Marketing/Launch Strategy
- Submit to Product Hunt
- Share on Hacker News
- LinkedIn posts with example calculations
- Twitter with screenshot examples
- SEO for "meeting cost calculator" keywords
- Embed widget for blogs

## Risk Mitigation
- **Low engagement**: Focus on making the counter visually satisfying
- **Not shareable enough**: Ensure summary screen is screenshot-perfect
- **Too complex**: Keep MVP ultra-simple, resist feature creep
- **Not viral**: Make default examples relatable and share-worthy

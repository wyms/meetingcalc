# Deployment Checklist

## Pre-Launch Checklist

### Testing
- [ ] Test on Chrome desktop
- [ ] Test on Firefox desktop
- [ ] Test on Safari desktop
- [ ] Test on mobile Safari (iOS)
- [ ] Test on mobile Chrome (Android)
- [ ] Test all preset buttons work
- [ ] Test manual participant entry
- [ ] Test remove participant functionality
- [ ] Test timer start/pause/resume/stop
- [ ] Test cost calculations are accurate
- [ ] Test copy summary to clipboard
- [ ] Test keyboard navigation
- [ ] Test with 1 participant
- [ ] Test with 50+ participants

### Performance
- [ ] Page loads in under 2 seconds
- [ ] Timer updates smoothly (no lag)
- [ ] Animations are smooth (60fps)
- [ ] No console errors
- [ ] No console warnings

### SEO & Sharing
- [ ] Meta tags are correct
- [ ] Open Graph tags work (test with Facebook debugger)
- [ ] Twitter cards work (test with Twitter card validator)
- [ ] Favicon is set (optional)
- [ ] Title is descriptive
- [ ] Meta description is compelling

### Content Review
- [ ] No typos in UI text
- [ ] Numbers format correctly
- [ ] Currency displays properly
- [ ] Time formatting is correct
- [ ] Summary messages are appropriate
- [ ] Footer text is accurate

### Code Quality
- [ ] No hardcoded sensitive data
- [ ] Code is commented where necessary
- [ ] Console.logs removed (or minimal)
- [ ] No unused CSS
- [ ] No unused JavaScript functions

## Deployment Options

### Option 1: GitHub Pages (Recommended for MVP)

1. Create GitHub repository
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Meeting Cost Calculator MVP"
   git branch -M main
   git remote add origin https://github.com/yourusername/meetingcalc.git
   git push -u origin main
   ```

2. Enable GitHub Pages
   - Go to repository Settings
   - Navigate to Pages section
   - Source: Deploy from branch
   - Branch: main
   - Folder: / (root)
   - Click Save

3. Access your site
   - URL: `https://yourusername.github.io/meetingcalc/`
   - Takes 1-2 minutes to deploy

### Option 2: Netlify (Easiest)

1. Drag & Drop Method
   - Go to https://app.netlify.com/drop
   - Drag the entire project folder
   - Get instant URL

2. GitHub Integration (Better)
   - Connect GitHub account
   - Select repository
   - Build settings: None needed (static site)
   - Deploy

3. Custom Domain (Optional)
   - Domain settings > Add custom domain
   - Update DNS records as instructed

### Option 3: Vercel

1. Install Vercel CLI
   ```bash
   npm i -g vercel
   ```

2. Deploy
   ```bash
   vercel
   ```

3. Follow prompts
   - Confirm project name
   - Confirm directory
   - Wait for deployment

### Option 4: Cloudflare Pages

1. Connect to GitHub
2. Select repository
3. Build settings:
   - Build command: (leave empty)
   - Build output directory: /
4. Deploy

## Post-Launch Checklist

### Analytics Setup (Optional)
- [ ] Add Google Analytics
- [ ] Add privacy policy (if collecting analytics)
- [ ] Track key events:
  - Participants added
  - Meetings started
  - Meetings ended
  - Summaries copied

### Marketing & Launch

#### Product Hunt Launch
- [ ] Create Product Hunt account
- [ ] Prepare screenshots (mobile + desktop)
- [ ] Write compelling description
- [ ] Post on Wednesday 12:01 AM PST
- [ ] Engage with comments all day

#### Social Media
- [ ] Twitter thread with examples
- [ ] LinkedIn post with use case
- [ ] Reddit r/productivity (careful with self-promotion rules)
- [ ] Hacker News Show HN post
- [ ] Share in relevant Discord/Slack communities

#### Content Marketing
- [ ] Write blog post about meeting costs
- [ ] Create example screenshots for sharing
- [ ] Record demo video
- [ ] Share on dev.to or Medium

### SEO
- [ ] Submit to Google Search Console
- [ ] Submit sitemap (if applicable)
- [ ] Get backlinks from launch posts
- [ ] Monitor keyword rankings:
  - "meeting cost calculator"
  - "how much do meetings cost"
  - "meeting expense tracker"

### Monitoring
- [ ] Set up uptime monitoring (UptimeRobot, Pingdom)
- [ ] Monitor Core Web Vitals
- [ ] Check error tracking (Sentry, optional)
- [ ] Set up Google Alerts for mentions

## Quick Launch Commands

### Deploy to GitHub Pages
```bash
# First time setup
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin YOUR_REPO_URL
git push -u origin main

# Enable Pages in GitHub Settings

# Future updates
git add .
git commit -m "Update: description"
git push
```

### Deploy to Netlify CLI
```bash
# Install
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod
```

### Deploy to Vercel
```bash
# Install
npm i -g vercel

# Deploy
vercel --prod
```

## Success Metrics to Track

Week 1:
- [ ] 100 unique visitors
- [ ] 50 meetings calculated
- [ ] 10 social shares

Month 1:
- [ ] 1,000 unique visitors
- [ ] 500 meetings calculated
- [ ] 100 social shares
- [ ] Featured on 1 blog/newsletter

Month 3:
- [ ] 10,000 unique visitors
- [ ] 5,000 meetings calculated
- [ ] Product Hunt featured
- [ ] 1,000+ Twitter impressions

## Troubleshooting

### Site not loading
- Check GitHub Pages is enabled
- Verify branch name is correct
- Check for typos in file names
- Wait 2-3 minutes for DNS propagation

### Buttons not working
- Check browser console for errors
- Verify app.js is loaded
- Check file paths are correct

### Styling broken
- Verify styles.css is linked correctly
- Check for CSS syntax errors
- Clear browser cache

## Next Steps After Launch

1. Monitor analytics daily for first week
2. Respond to all feedback quickly
3. Fix bugs immediately
4. Consider viral features:
   - Social sharing buttons
   - Twitter card with meeting cost
   - Meeting cost comparison charts
5. Plan v2 features based on feedback

## Important Notes

- Don't add too many features too quickly
- Focus on virality over complexity
- Keep load time under 2 seconds always
- Make sharing as easy as possible
- Screenshots should look professional
- Test on real users before major launches

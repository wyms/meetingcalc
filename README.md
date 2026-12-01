# Meeting Cost Calculator

A real-time meeting cost calculator that helps visualize how much your meetings actually cost. Perfect for sharing on social media to highlight meeting efficiency (or inefficiency).

## Features

- **Real-time cost tracking**: Watch the dollars tick up as your meeting progresses
- **Quick presets**: Start calculating instantly with common team configurations
- **Flexible input**: Support for both annual salaries and hourly rates
- **Shareable summaries**: Copy meeting cost summaries to share with your team
- **Zero friction**: No signup, no backend, works entirely in your browser
- Names, salaries, and meeting costs stay in the tab until you close or refresh it. The calculator uses no analytics or persistent storage.
- **Mobile responsive**: Works on desktop and mobile devices

## How to Use

### Quick Start (Presets)
1. Open `index.html` in your browser
2. Click one of the quick start presets (e.g., "Engineering Team")
3. Click "Start Meeting"
4. Watch the cost counter tick up
5. Click "End Meeting" when done
6. Screenshot or copy the summary to share

### Manual Entry
1. Enter participant details:
   - Name (optional)
   - Choose "Annual Salary" or "Hourly Rate"
   - Enter the amount
   - Click "+ Add"
2. Repeat for all participants
3. Click "Start Meeting"
4. Use Pause/Resume as needed
5. Click "End Meeting" to see the summary

## Running Locally

Simply open `index.html` in any modern web browser. No build process or server required.

```bash
# Option 1: Open directly
# Double-click index.html

# Option 2: Use a local server (optional)
python -m http.server 8000
# Then open http://localhost:8000

# Option 3: Use Node.js http-server
npx http-server
```

## Deployment

This is a static website that can be deployed to any static hosting service:

### GitHub Pages

1. Push the site files to `main`.
2. Under **Settings → Pages**, choose **Deploy from a branch**.
3. Select **main** and **/(root)**, then save.
4. Once GitHub finishes publishing, open the [meeting calculator](https://wyms.github.io/meetingcalc/).

### Netlify
1. Drag and drop the folder to Netlify
2. Or connect your GitHub repository
3. Instant deployment

### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project directory
3. Follow the prompts

## Technology Stack

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS Grid/Flexbox
- **Vanilla JavaScript**: No frameworks, pure ES6+
- **No dependencies**: Zero npm packages required
- **No build step**: Works out of the box

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Use Cases

- **Startup standups**: Show the cost of daily standups
- **Executive meetings**: Highlight the expense of leadership time
- **All-hands meetings**: Demonstrate the cost of company-wide gatherings
- **Meeting optimization**: Use data to justify shorter or fewer meetings
- **Social media content**: Share screenshot-worthy meeting costs

## Viral Features

- Screenshot-worthy summary screen
- Shareable copy-to-clipboard functionality
- Contextual messages based on meeting cost
- Large, eye-catching cost counter
- Professional design suitable for LinkedIn/Twitter

## Customization

### Change Color Scheme
Edit CSS variables in `styles.css`:
```css
:root {
    --primary-color: #2563eb;
    --primary-dark: #1e40af;
    /* ... etc */
}
```

### Add New Presets
Edit the `presets` object in `app.js`:
```javascript
const presets = {
    'your-preset': {
        count: 10,
        avgSalary: 90000,
        name: 'Your Team Name'
    }
};
```

### Modify Calculations
The hourly rate calculation assumes 2080 working hours per year:
- 40 hours/week × 52 weeks = 2080 hours

To change this, edit the `calculateHourlyRate()` function in `app.js`.

## SEO Optimization

The app includes:
- Semantic HTML structure
- Open Graph meta tags for social sharing
- Descriptive title and meta description
- Mobile-friendly viewport settings

## Future Enhancements

Potential features for future versions:
- Calendar integration (Google Calendar, Outlook)
- Meeting history/analytics
- Team templates (save common team configs)
- Export to PDF
- Meeting efficiency score
- Browser extension
- Slack/Teams integration
- Dark mode

## Contributing

This is an MVP. Contributions are welcome! Some areas for improvement:
- Accessibility enhancements
- More preset templates
- Better mobile UX
- Animation improvements
- Additional sharing options

## License

MIT License - feel free to use and modify as needed.

## Credits

Built as a demonstration of viral web app development with minimal dependencies and maximum impact.

---

**Remember**: The goal isn't just to track meeting costs, but to create shareable moments that spread awareness about meeting efficiency.

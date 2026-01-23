# Changelog

All notable changes to the Meeting Cost Calculator will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-01-22

### Added
- Initial MVP release
- Real-time meeting cost calculator
- Participant management (add/remove)
- Support for annual salary and hourly rate inputs
- Four quick-start presets:
  - Small Team (5 people @ $80k avg)
  - Engineering Team (8 people @ $100k avg)
  - Executive Meeting (6 people @ $180k avg)
  - All-Hands (30 people @ $85k avg)
- Meeting timer with start/pause/resume/stop functionality
- Live cost counter with smooth animation
- Cost per minute display
- Summary screen with:
  - Total meeting cost
  - Duration
  - Participant count
  - Cost per minute
  - Contextual message based on cost
- Copy to clipboard functionality for sharing
- Fully responsive design (mobile, tablet, desktop)
- Professional gradient design
- Zero dependencies (vanilla JS)
- Privacy-first (all calculations client-side)
- SEO optimized with meta tags
- Social sharing meta tags (Open Graph, Twitter)

### Technical Details
- HTML5 semantic markup
- CSS3 with modern features (Grid, Flexbox, CSS variables)
- Vanilla JavaScript (ES6+)
- No build process required
- No external dependencies
- Browser support: Chrome, Firefox, Safari, Edge (latest versions)

## [Unreleased]

### Planned Features (Post-MVP)
- Calendar integration (Google Calendar, Outlook)
- Meeting history/analytics dashboard
- Team templates (save and reuse team configurations)
- Export summary to PDF
- Meeting efficiency score
- Cost comparison charts
- Browser extension
- Dark mode
- Keyboard shortcuts
- Undo/redo participant changes
- Meeting notes field
- Custom currency support
- Multi-language support
- Meeting categories/tags
- Email summary feature
- Slack/Teams integration
- API for embedding in other tools
- Advanced presets with role-specific salaries
- Meeting cost alerts/warnings
- Automatic time zone handling
- Meeting cost trends over time

### Known Issues
None currently reported.

### Future Improvements
- Add print stylesheet for summary screen
- Improve accessibility (ARIA labels, better keyboard nav)
- Add more animation polish
- Optimize for very large participant counts (100+)
- Add service worker for offline capability
- Add more contextual messages
- Improve mobile touch targets
- Add haptic feedback on mobile
- Add sound effects (optional, toggle)
- Create PWA manifest for install-to-homescreen

## Version History

**1.0.0** - MVP Launch
- Core features complete
- Ready for production deployment
- User testing phase

---

## How to Report Issues

If you encounter bugs or have feature requests:
1. Check if issue already exists in GitHub Issues
2. Create new issue with:
   - Clear description
   - Steps to reproduce (for bugs)
   - Expected vs actual behavior
   - Browser/device information
   - Screenshots if applicable

## Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - See LICENSE file for details

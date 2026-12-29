# Testing Checklist

Test at 1440px, 768px and 375px wide, in Chrome and one other browser (Safari or Firefox).

## Navigation
- [ ] Logo returns to `index.html` from both pages
- [ ] Header links scroll to the right sections on the home page
- [ ] From `impact.html`, header and footer links return to the right home sections
- [ ] "Our Impact" links open `impact.html` and show as current in the header there
- [ ] Menu button opens and closes the mobile menu; links and Escape close it
- [ ] Header stays visible on scroll and does not cover section headings
- [ ] Skip link appears on first Tab press

## Donate buttons
- [ ] `js/config.js` holds your real DM link
- [ ] Every Donate Now button (header, hero, campaigns, footer, impact page) opens it in a new tab

## Content and layout
- [ ] Home sections appear in the agreed order
- [ ] Hero text is readable over your final photo
- [ ] No horizontal scrolling at 375px
- [ ] Cards align and buttons sit at the bottom of campaign cards
- [ ] All images load and crop well; none are blurry
- [ ] Impact rows alternate image side on desktop and stack on mobile
- [ ] Footer matches on both pages

## FAQ accordion
- [ ] Clicking a question opens it; opening another closes the first
- [ ] Works with keyboard (Tab, then Enter or Space)

## Contact form
- [ ] Empty submit is blocked with browser messages
- [ ] Invalid email is rejected; message under 10 characters is rejected
- [ ] Before Formspree: shows the "not connected" message
- [ ] After Formspree: success message appears, form clears, submission arrives
- [ ] Labels are read by a screen reader

## Quality
- [ ] Keyboard focus is visible everywhere
- [ ] Browser console shows no errors
- [ ] Lighthouse: Performance, Accessibility, SEO and Best Practices above 90
- [ ] Page titles and descriptions are unique per page
- [ ] "Reduce motion" setting turns off the fade-in animation
- [ ] All placeholder text, emails, names and `demo-note` lines are replaced or removed

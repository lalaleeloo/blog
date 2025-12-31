# Daily Thoughts Blog

A minimalist personal blog for sharing daily ideas and reflections in just a few words.

## Features

- Clean, minimalist design
- Easy daily updates
- Responsive layout
- Chronological post display (newest first)

## How to Add Daily Updates

Simply edit the `posts.json` file and add a new entry at the top of the array:

```json
[
    {
        "date": "2025-12-31",
        "content": "Your daily thought or idea here."
    },
    ...
]
```

### Date Format

Use `YYYY-MM-DD` format for dates (e.g., `2025-12-31`).

### Content Guidelines

Keep your thoughts concise and meaningful. This blog is designed for short, impactful reflections - a few sentences at most.

## Running Locally

Simply open `index.html` in your web browser. For proper JSON loading, you may need to run a local server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js
npx serve

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000` in your browser.

## Deployment

This is a static site that can be deployed to:
- GitHub Pages
- Netlify
- Vercel
- Any static hosting service

## File Structure

```
.
├── index.html      # Main blog page
├── styles.css      # Styling
├── script.js       # Post loading logic
├── posts.json      # Your daily posts
└── README.md       # This file
```

## Customization

- Edit `styles.css` to change colors, fonts, and layout
- Modify the title and subtitle in `index.html`
- Adjust the date format in `script.js` if needed

---

Start sharing your daily thoughts today!

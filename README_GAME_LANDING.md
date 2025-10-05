# GameHub - Modern Game Landing Page

A beautiful, responsive landing page for games with modern UI/UX design, similar to popular game websites.

## Features

✨ **Modern Design**
- Beautiful gradient backgrounds
- Smooth animations and transitions
- Responsive grid layout
- Interactive hover effects

🎮 **Game Showcase**
- Featured games slider
- Category filtering
- Game cards with ratings and download counts
- Sort functionality

📱 **Fully Responsive**
- Mobile-friendly navigation
- Adaptive layouts for all screen sizes
- Touch-friendly interactions

🚀 **Interactive Features**
- Smooth scrolling navigation
- Category filters
- Search functionality
- Newsletter subscription
- Download tracking

## Installation

1. Install dependencies:
```bash
pip install -r requirements.txt
```

## Running the Application

Run the Flask application:
```bash
python game_app.py
```

The application will be available at: `http://localhost:5000`

## Project Structure

```
.
├── game_app.py              # Flask application
├── templates/
│   └── index.html           # Main landing page template
├── static/
│   ├── css/
│   │   └── style.css        # Styling
│   └── js/
│       └── script.js        # Interactive functionality
└── requirements.txt         # Python dependencies
```

## Features Details

### Hero Section
- Eye-catching hero with animated text
- Call-to-action buttons
- Statistics display (games, downloads, ratings)

### Featured Games
- Horizontal slider for featured games
- Play button overlay on hover
- Game ratings and download counts

### Category Filter
- Dynamic filtering by game category
- Categories: Action, Adventure, Racing, Puzzle, Sports, Strategy

### Games Grid
- Responsive grid layout
- Hover effects with smooth transitions
- Download buttons with loading states
- Like/favorite functionality

### About Section
- Feature highlights
- Professional layout
- Trust indicators

### Newsletter
- Email subscription form
- Attractive gradient background

### Footer
- Multi-column layout
- Social media links
- Quick navigation links

## Customization

### Adding New Games

Edit `game_app.py` and add games to the `GAMES` list:

```python
{
    "id": 13,
    "title": "Your Game Title",
    "category": "Action",
    "image": "https://your-image-url.com/image.jpg",
    "rating": 4.5,
    "downloads": "10M+",
    "featured": True
}
```

### Changing Colors

Edit `static/css/style.css` and modify the CSS variables in `:root`:

```css
:root {
    --primary-color: #6366f1;
    --secondary-color: #8b5cf6;
    --accent-color: #ec4899;
    /* ... */
}
```

### Adding Categories

Edit `game_app.py` and add to the `CATEGORIES` list:

```python
CATEGORIES = ["All", "Action", "Adventure", "Racing", "Puzzle", "Sports", "Strategy", "YourCategory"]
```

## Technologies Used

- **Backend**: Flask (Python)
- **Frontend**: HTML5, CSS3, JavaScript
- **Icons**: Font Awesome
- **Images**: Unsplash (placeholder images)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## License

This project is open source and available for personal and commercial use.

## Credits

- Design inspiration from modern gaming websites
- Icons by Font Awesome
- Images from Unsplash

---

Built with ❤️ for gamers

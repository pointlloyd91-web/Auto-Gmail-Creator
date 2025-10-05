# Quick Start Guide - GameHub Landing Page

## 🚀 How to Run

### Option 1: Using the startup script (Recommended)
```bash
./run_game_app.sh
```

### Option 2: Run directly
```bash
python3 game_app.py
```

### Option 3: Using Flask command
```bash
export FLASK_APP=game_app.py
flask run --host=0.0.0.0 --port=5000
```

## 📋 Prerequisites

Make sure Flask is installed:
```bash
pip install flask
```

Or install all requirements:
```bash
pip install -r requirements.txt
```

## 🌐 Access the Application

Once the server is running, open your browser and go to:
```
http://localhost:5000
```

Or if accessing from another device on the network:
```
http://YOUR_IP_ADDRESS:5000
```

## 📁 Project Files

```
GameHub Landing Page
├── game_app.py              ← Flask backend (START HERE)
├── templates/
│   └── index.html          ← Main HTML template
├── static/
│   ├── css/
│   │   └── style.css       ← All styling
│   └── js/
│       └── script.js       ← Interactive features
├── run_game_app.sh         ← Easy startup script
└── requirements.txt        ← Dependencies
```

## ✨ Features You'll See

1. **Hero Section** - Animated hero with game statistics
2. **Featured Games** - Horizontal scrolling carousel
3. **Category Filter** - Filter games by genre
4. **Games Grid** - All games in responsive grid
5. **About Section** - Features and benefits
6. **Newsletter** - Email subscription form
7. **Footer** - Links and social media

## 🎨 Customization

### Change Colors
Edit `static/css/style.css` - lines 9-20 (CSS variables)

### Add Games
Edit `game_app.py` - lines 7-108 (GAMES list)

### Modify Layout
Edit `templates/index.html`

### Add Features
Edit `static/js/script.js`

## 🛠️ Troubleshooting

### Port already in use?
```bash
# Use a different port
python3 game_app.py
# Then edit game_app.py and change port from 5000 to something else
```

### Flask not found?
```bash
pip install flask
# or
pip3 install flask
```

### Can't access from other devices?
Make sure the server is running with host='0.0.0.0' (already set in game_app.py)

## 📱 Mobile Testing

The page is fully responsive! Test on:
- Desktop browsers
- Mobile browsers
- Tablets

## 🎮 Next Steps

1. Replace placeholder images with real game images
2. Connect to a real database instead of the GAMES list
3. Add user authentication
4. Implement actual download functionality
5. Add game details pages
6. Connect newsletter to email service

## 💡 Tips

- Press `Ctrl+C` in terminal to stop the server
- Changes to Python code require server restart
- Changes to HTML/CSS/JS only need page refresh
- Use browser DevTools (F12) to debug

---

Enjoy your GameHub landing page! 🎮✨

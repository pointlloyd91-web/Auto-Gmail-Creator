from flask import Flask, render_template, jsonify

app = Flask(__name__)

# Sample game data
GAMES = [
    {
        "id": 1,
        "title": "Shadow Warriors",
        "category": "Action",
        "image": "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400&h=250&fit=crop",
        "rating": 4.5,
        "downloads": "10M+",
        "featured": True
    },
    {
        "id": 2,
        "title": "Racing Legends",
        "category": "Racing",
        "image": "https://images.unsplash.com/photo-1511882150382-421056c89033?w=400&h=250&fit=crop",
        "rating": 4.8,
        "downloads": "25M+",
        "featured": True
    },
    {
        "id": 3,
        "title": "Puzzle Master",
        "category": "Puzzle",
        "image": "https://images.unsplash.com/photo-1611996575749-79a3a250f948?w=400&h=250&fit=crop",
        "rating": 4.3,
        "downloads": "5M+",
        "featured": False
    },
    {
        "id": 4,
        "title": "Battle Royale Arena",
        "category": "Action",
        "image": "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=250&fit=crop",
        "rating": 4.7,
        "downloads": "50M+",
        "featured": True
    },
    {
        "id": 5,
        "title": "Mystic Quest",
        "category": "Adventure",
        "image": "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=400&h=250&fit=crop",
        "rating": 4.6,
        "downloads": "15M+",
        "featured": False
    },
    {
        "id": 6,
        "title": "Sports Champion",
        "category": "Sports",
        "image": "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400&h=250&fit=crop",
        "rating": 4.4,
        "downloads": "8M+",
        "featured": False
    },
    {
        "id": 7,
        "title": "Tower Defense Pro",
        "category": "Strategy",
        "image": "https://images.unsplash.com/photo-1556438064-2d7646166914?w=400&h=250&fit=crop",
        "rating": 4.5,
        "downloads": "12M+",
        "featured": False
    },
    {
        "id": 8,
        "title": "Zombie Survival",
        "category": "Action",
        "image": "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=250&fit=crop",
        "rating": 4.6,
        "downloads": "20M+",
        "featured": False
    },
    {
        "id": 9,
        "title": "Candy Match",
        "category": "Puzzle",
        "image": "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=400&h=250&fit=crop",
        "rating": 4.2,
        "downloads": "30M+",
        "featured": False
    },
    {
        "id": 10,
        "title": "Space Explorer",
        "category": "Adventure",
        "image": "https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=400&h=250&fit=crop",
        "rating": 4.7,
        "downloads": "18M+",
        "featured": False
    },
    {
        "id": 11,
        "title": "Football Manager",
        "category": "Sports",
        "image": "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=250&fit=crop",
        "rating": 4.5,
        "downloads": "22M+",
        "featured": False
    },
    {
        "id": 12,
        "title": "City Builder",
        "category": "Strategy",
        "image": "https://images.unsplash.com/photo-1486572788966-cfd3df1f5b42?w=400&h=250&fit=crop",
        "rating": 4.4,
        "downloads": "16M+",
        "featured": False
    }
]

CATEGORIES = ["All", "Action", "Adventure", "Racing", "Puzzle", "Sports", "Strategy"]

@app.route('/')
def index():
    featured_games = [game for game in GAMES if game.get('featured', False)]
    return render_template('index.html', games=GAMES, categories=CATEGORIES, featured_games=featured_games)

@app.route('/api/games')
def get_games():
    return jsonify(GAMES)

@app.route('/api/games/<int:game_id>')
def get_game(game_id):
    game = next((game for game in GAMES if game['id'] == game_id), None)
    if game:
        return jsonify(game)
    return jsonify({'error': 'Game not found'}), 404

@app.route('/api/games/category/<category>')
def get_games_by_category(category):
    if category.lower() == 'all':
        return jsonify(GAMES)
    filtered_games = [game for game in GAMES if game['category'].lower() == category.lower()]
    return jsonify(filtered_games)

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)

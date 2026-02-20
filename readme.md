# MovieFlix 🎬

A modern, responsive movie website built with HTML, CSS, and JavaScript. Browse through featured movies, search for your favorites, and explore different genres.

![MovieFlix](https://img.shields.io/badge/MovieFlix-v1.0-red)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## 🌟 Features

- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **Search Functionality** - Real-time search to find movies by title or genre
- **Genre Filtering** - Browse movies by categories (Action, Comedy, Thriller, Sci-Fi, Horror, Drama)
- **Interactive UI** - Smooth animations, hover effects, and transitions
- **Movie Cards** - Detailed movie information with ratings and play buttons
- **Trending Section** - Highlights popular and must-watch movies
- **Modal Popups** - Interactive modals for movie playback and information
- **Parallax Effects** - Engaging scroll animations
- **Smooth Navigation** - Seamless scrolling between sections

## 📁 File Structure

```
├── index.html      # Main HTML structure
├── styles.css      # Complete styling and responsive design
├── script.js       # JavaScript functionality and interactions
└── readme.md       # Project documentation
```

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, or Edge)
- No server or additional dependencies required!

### Installation

1. Clone or download this repository
2. Open `index.html` in your web browser
3. That's it! The website is ready to use

```bash
# Clone the repository (if using git)
git clone <repository-url>
cd repo

# Open in browser
start index.html  # Windows
open index.html   # macOS
xdg-open index.html  # Linux
```

## 💡 How to Use

### Navigation
- Click on navigation links to jump to different sections
- The active section is highlighted in the navigation bar

### Search Movies
- Use the search box in the header to find movies
- Search works by movie title or genre
- Press Enter or click the search button

### Browse by Genre
- Scroll to the "Browse by Genre" section
- Click on any genre card to filter movies
- The page will scroll to the movies section with filtered results

### Watch Movies
- Hover over any movie card to see the play button
- Click the play button or anywhere on the card
- A modal will appear (demo version)

## 🎨 Design Features

### Color Scheme
- Primary: `#e50914` (Netflix Red)
- Background: `#0f0f0f` (Deep Black)
- Cards: `#1a1a1a` (Dark Gray)
- Text: `#ffffff` (White) & `#999` (Light Gray)

### Animations
- Fade-in effects on page load
- Slide animations for hero section
- Hover transitions on cards and buttons
- Parallax scrolling on hero background
- Smooth section reveals on scroll

### Responsive Breakpoints
- Desktop: 1400px and above
- Tablet: 968px - 1399px
- Mobile: 600px and below

## 🔧 Customization

### Adding More Movies

Edit the `index.html` file and add new movie cards in the `movies-grid` section:

```html
<div class="movie-card" data-genre="your-genre">
    <div class="movie-poster">
        <img src="your-image-url" alt="Movie Title">
        <div class="movie-overlay">
            <button class="play-btn"><i class="fas fa-play"></i></button>
        </div>
    </div>
    <div class="movie-info">
        <h3 class="movie-title">Your Movie Title</h3>
        <div class="movie-meta">
            <span class="rating"><i class="fas fa-star"></i> 8.5</span>
            <span class="year">2026</span>
        </div>
        <p class="movie-genre">Genre 1, Genre 2</p>
    </div>
</div>
```

### Changing Colors

Edit `styles.css` and modify the color variables:
- Replace `#e50914` with your primary color
- Adjust background colors as needed

### Modifying Genres

Add or remove genres in both:
1. `index.html` - Update the genres grid
2. `script.js` - Update genre filtering logic if needed

## 📱 Browser Compatibility

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Opera (latest)

## 📝 Technologies Used

- **HTML5** - Semantic markup and structure
- **CSS3** - Styling, animations, and responsive design
  - Flexbox & Grid layouts
  - Custom animations
  - Media queries
- **JavaScript (ES6+)** - Interactivity and functionality
  - DOM manipulation
  - Event handling
  - Intersection Observer API
- **Font Awesome** - Icons

## 🎯 Future Enhancements

Potential features to add:
- [ ] Integration with real movie API (TMDb, OMDb)
- [ ] User authentication and favorites
- [ ] Movie trailers and video playback
- [ ] Advanced filtering (by year, rating, etc.)
- [ ] Dark/Light theme toggle
- [ ] Movie recommendations
- [ ] User reviews and ratings
- [ ] Watchlist functionality

## 📄 License

This project is open source and available for personal and educational use.

## 👨‍💻 Author

Created with ❤️ by MovieFlix Team

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

---

**Enjoy browsing movies!** 🍿

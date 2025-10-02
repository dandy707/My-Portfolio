import "./App.css";

function App() {
  const projects = [
    {
      name: "Todo App",
      demo: "https://todo-app-k3cw.vercel.app/",
      github: "https://github.com/dandy707/Todo-App",
      tech: "React, CSS",
    },
    {
      name: "Weather App",
      demo: "https://weather-app-six-kappa-34.vercel.app/",
      github: "https://github.com/dandy707/Weather-app",
      tech: "Html, CSS, JavaScript, OpenWeather API",
    },
    {
      name: "Browser Extension",
      demo: "https://browser-extension-k48pzgtii-frank-dandys-projects.vercel.app/",
      github: "https://github.com/dandy707/Browser-Extension",
      tech: "Html, CSS, JavaScript",
    },

    {
      name: "Product List With Cart",
      demo: "https://product-list-with-cart-omega-one.vercel.app/",
      github: "https://github.com/dandy707/Product-List-With-Cart",
      tech: "Html, CSS, JavaScript",
    },

    {
      name: "Ticket Generator",
      demo: "https://ticket-generator-sandy.vercel.app/",
      github: "https://github.com/dandy707/Ticket-Generator",
      tech: "Html, CSS, JavaScript",
    },

    {
      name: "E-Commerce Product Page",
      demo: "https://ecommerce-product-page-jet-seven.vercel.app/",
      github: "https://github.com/dandy707/Ecommerce-product-page",
      tech: "React, CSS",
    },

    {
      name: "Coffee Website",
      demo: "https://coffee-website-chi-ten.vercel.app/",
      github: "https://github.com/dandy707/Coffee-Website",
      tech: "Html, CSS, JavaScript",
    },
    {
      name: "Hangman Game",
      demo: "https://hangman-game-tan-eight.vercel.app/",
      github: "https://github.com/dandy707/Hangman-Game",
      tech: "Html, CSS, JavaScript",
    },

    {
      name: "Camping Gear Website",
      demo: "https://camping-gear-website.vercel.app/",
      github: "https://github.com/dandy707/Camping-gear-website",
      tech: "Html, CSS, JavaScript",
    },

    {
      name: "Draggable List",
      demo: "https://draggable-list-kappa.vercel.app/",
      github: "https://github.com/dandy707/Draggable-List",
      tech: "Html, CSS, JavaScript",
    },

    {
      name: "Draggable Card Slider",
      demo: "https://draggable-card-slider-two.vercel.app/",
      github: "https://github.com/dandy707/Draggable-Card-Slider",
      tech: "Html, CSS, JavaScript",
    },

    {
      name: "Fiverr Home Page",
      demo: "https://fiverr-home-page-self.vercel.app/",
      github: "https://github.com/dandy707/Fiverr-Home-Page",
      tech: "Html, CSS, JavaScript",
    },

    {
      name: "Gradient Generator",
      demo: "https://gradient-generator-indol.vercel.app/",
      github: "https://github.com/dandy707/Gradient-Generator",
      tech: "Html, CSS, JavaScript",
    },

    {
      name: "Image Editor",
      demo: "https://image-editor-six-wheat.vercel.app/",
      github: "https://github.com/dandy707/Image-Editor",
      tech: "Html, CSS, JavaScript",
    },

    {
      name: "Horizontal Scroll Image Gallery",
      demo: "https://horizontal-scroll-image-gallery.vercel.app/",
      github: "https://github.com/dandy707/Horizontal-Scroll-Image-Gallery",
      tech: "Html, CSS, JavaScript",
    },

    {
      name: "Image Gallery",
      demo: "https://image-gallery-sigma-sandy.vercel.app/",
      github: "https://github.com/dandy707/Image-Gallery",
      tech: "Html, CSS, JavaScript",
    },
  ];

  return (
    <div className="app">
      <header className="header">
        <h1>Chinedu Chukwuegbim Projects</h1>
        <p>A collection of my web development projects deployed on Vercel</p>
      </header>

      <main className="projects">
        {projects.map((p, i) => (
          <div key={i} className="card">
            <h2>{p.name}</h2>
            <p>{p.tech}</p>
            <div className="links">
              <a href={p.demo} target="_blank" rel="noopener noreferrer">
                🌐 Live Demo
              </a>
              <a href={p.github} target="_blank" rel="noopener noreferrer">
                💻 GitHub
              </a>
            </div>
          </div>
        ))}
      </main>

      <footer className="footer">
        © {new Date().getFullYear()} Chukwuegbim Chinedu. All rights reserved.
      </footer>
    </div>
  );
}

export default App;

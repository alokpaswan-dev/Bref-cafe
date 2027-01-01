
import { useState } from 'react';
import './App.css';

function App() {
   const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <main className="website" id="top">
      <nav className="navbar">
  <a
    href="#top"
    className="logo"
    onClick={() => setIsMenuOpen(false)}
  >
    BREW<span>.</span>
  </a>

  <div
    className={`nav-links ${isMenuOpen ? 'nav-links-open' : ''}`}
    id="mobile-navigation"
  >
    <a href="#story" onClick={() => setIsMenuOpen(false)}>
      Our Story
    </a>

    <a href="#menu" onClick={() => setIsMenuOpen(false)}>
      Our Coffee
    </a>

    <a href="#menu" onClick={() => setIsMenuOpen(false)}>
      Menu
    </a>

    <a href="#visit" onClick={() => setIsMenuOpen(false)}>
      Visit Us
    </a>
  </div>

  <a
    href="#menu"
    className="nav-button"
    onClick={() => setIsMenuOpen(false)}
  >
    EXPLORE MENU ↗
  </a>

  <button
    className="menu-toggle"
    type="button"
    aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
    aria-expanded={isMenuOpen}
    aria-controls="mobile-navigation"
    onClick={() => setIsMenuOpen(!isMenuOpen)}
  >
    {isMenuOpen ? '✕' : '☰'}
  </button>
</nav>

      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">
            THE ART OF SLOW LIVING
          </p>

          <h1>
            A little<br />
            more <em>coffee.</em>
            <br />
            A lot more<br />
            <em>moments.</em>
          </h1>

          <p className="description">
            Thoughtfully sourced beans, beautifully
            crafted coffee, and moments worth
            slowing down for.
          </p>

          <a href="#menu" className="hero-button">
            DISCOVER OUR MENU <span>↗</span>
          </a>

          <div className="hero-bottom">
            <span>EST. 2027</span>
            <span>CRAFTED WITH PASSION</span>
          </div>
        </div>

        <div className="hero-image">
          <div className="image-overlay">
            <span>01 / THE SIGNATURE COLLECTION</span>
            <span>MADE TO BE SAVOURED.</span>
          </div>
        </div>
      </section>

      <div className="announcement">
        <span>GOOD COFFEE.</span>
        <span>GOOD COMPANY.</span>
        <span>GREAT MOMENTS.</span>
      </div>


<section className="story" id="story">

  <div className="story-image">
    <img
      src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1200&q=85"
      alt="Warm and welcoming coffee shop interior"
    />

    <span className="story-image-label">
      A SPACE TO SLOW DOWN
    </span>
  </div>

  <div className="story-content">

    <p className="story-eyebrow">
      OUR STORY — BREW CAFÉ
    </p>

    <h2>
      Not just coffee.
      <br />
      <em>A feeling.</em>
    </h2>

    <p>
      We believe the best moments in life
      deserve a beautiful cup of coffee.
    </p>

    <p>
      From thoughtfully selected beans to
      the final pour, every detail is about
      creating an experience worth slowing
      down for.
    </p>

    <a href="#menu" className="story-link">
      DISCOVER OUR WORLD ↗
    </a>

  </div>

</section>

{/* SIGNATURE COFFEE MENU */}

<section className="menu-section" id="menu">

  <div className="menu-heading">
    <p className="menu-eyebrow">
      A TASTE OF BREW CAFÉ
    </p>

    <h2>
      Crafted to be <em>savoured.</em>
    </h2>

    <p className="menu-description">
      Thoughtfully prepared. Beautifully served.
      Every cup has a story.
    </p>
  </div>

  <div className="menu-grid">

    <div className="menu-card">
      <div className="menu-image">
        <img
          src="https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=85"
          alt="Creamy iced coffee"
        />
        <span>01 / SIGNATURE</span>
      </div>

      <div className="menu-info">
        <div className="menu-title">
          <h3>Iced Latte</h3>
          <span>₹220</span>
        </div>
        <p>
          Smooth espresso, chilled milk
          and a refreshing finish.
        </p>
      </div>
    </div>

    <div className="menu-card">
      <div className="menu-image">
        <img
          src="https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=800&q=85"
          alt="Freshly prepared cappuccino"
        />
        <span>02 / CLASSIC</span>
      </div>

      <div className="menu-info">
        <div className="menu-title">
          <h3>Cappuccino</h3>
          <span>₹190</span>
        </div>
        <p>
          Rich espresso finished with
          silky steamed milk and foam.
        </p>
      </div>
    </div>

    <div className="menu-card">
      <div className="menu-image">
        <img
          src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=85"
          alt="Rich espresso coffee"
        />
        <span>03 / ORIGINAL</span>
      </div>

      <div className="menu-info">
        <div className="menu-title">
          <h3>Espresso</h3>
          <span>₹150</span>
        </div>
        <p>
          Bold, aromatic and beautifully
          balanced in every sip.
        </p>
      </div>
    </div>

  </div>

  <div className="menu-footer">
    <p>GOOD COFFEE IS ALWAYS WORTH IT.</p>
    <a href="#visit">EXPLORE OUR WORLD ↗</a>
  </div>

</section>


{/* VISIT US SECTION */}

<section className="visit-section" id="visit">

  <div className="visit-heading">
    <p className="visit-eyebrow">COME FIND YOUR MOMENT</p>
    <h2>Your table <em>is waiting.</em></h2>
    <p>
      Good coffee, warm conversations and
      a little time just for yourself.
    </p>
  </div>

  <div className="visit-content">

    <div className="visit-image">
      <img
        src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1200&q=85"
        alt="Beautiful coffee being prepared"
      />
      <span>YOUR NEXT FAVOURITE PLACE</span>
    </div>

    <div className="visit-details" id="visit-details">

      <p className="visit-label">VISIT BREW CAFÉ</p>

      <h3>Stay a little longer.</h3>

      <div className="visit-info">
        <span>OUR LOCATION</span>
        <p>Tum munich Germany</p>

        <a
    href="https://www.google.com/maps/search/?api=1&query=Brew+Cafe"
    target="_blank"
    rel="noopener noreferrer"
    className="maps-link"
  >
    GET DIRECTIONS ↗
  </a>
      </div>

      <div className="visit-info">
        <span>OPENING HOURS</span>
        <p>Monday – Sunday</p>
        <p>9:00 AM – 10:00 PM</p>
      </div>

      <div className="visit-info">
        <span>GET IN TOUCH</span>
        <p>Chat with us on WhatsApp</p>
      </div>

      <a
    href="https://wa.me/919534135071"
    target="_blank"
    rel="noopener noreferrer"
    className="whatsapp-link"
  >
    CHAT WITH US ↗
  </a>

    </div>

  </div>

</section>

{/* FOOTER */}

<footer className="brew-footer">

  <div className="footer-main">
    <div>
      <h2>BREW<span>.</span></h2>
      <p>The art of slow living.</p>
    </div>

    <div className="footer-links">
      <a href="#story">OUR STORY</a>
      <a href="#menu">OUR MENU</a>
      <a href="#visit">VISIT US</a>
    </div>
  </div>

  <div className="footer-bottom">
    <p>© 2027 BREW CAFÉ. ALL RIGHTS RESERVED.</p>
    <p>CRAFTED WITH PASSION. SERVED WITH LOVE.</p>
  </div>

</footer>

    </main>
  );
}

export default App;

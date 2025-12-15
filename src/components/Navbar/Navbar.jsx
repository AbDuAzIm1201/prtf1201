
import React from "react";
import "./Navbar.css"; 

function Navbar() {
  return (
    <>
     
      <nav className="portfolio-navbar">
        <div className="logo">
          <a href="#home">Abduazim Ziyayev</a> 
        </div>
        <ul className="nav-links">
          <li><a href="#about" className="nav-link-item">About me</a></li>
          <li><a href="#portfolio" className="nav-link-item">Portfolio</a></li>
          <li><a href="#contact" className="nav-link-item contact-btn">Contact</a></li>
        </ul>
      
      </nav>

      
      <section id="home" className="section hero-section">
        <h1>Hello, I'm  Abduazim!</h1>
        <p>I am a Front and Backend developer. Check out my projects.</p>
      </section>

      
      <section id="about" className="section about-section">
        <h2>About me</h2>
        <div className="content-container">
            <p>
            👋 Hi, I'm Abduazim
💻 Web & Software Developer | 🚀 Open-source Enthusiast | 🌍 Always Learning

🌟 About Me
🔭 Currently working on: Cool Web Apps & Open-source Projects
🌱 Learning: React, Node.js, TypeScript
💡 Interested in: AI, Web3, and Scalable Systems
⚡ Fun fact: I love solving problems & building useful tools
🛠️ Tech Stack
Languages: JavaScript, Python, Django, Telegram bot
Frontend: React, Next.js, TailwindCSS, Html, css,
Backend: Node.js, Express, Django
Databases: MongoDB, PostgreSQL, MySQL
Tools & Platforms: Git, Docker, GitHub Actions, Linux
            </p>
        </div>
      </section>

      
      <section id="portfolio" className="section portfolio-section">
        <h2>Portfolio</h2>
        <div className="content-container">
            <p>
            My latest projects. All projects are open on GitHub.
                https://github.com/AbDuAzIm1201 You can see my profile here.  
            </p>
           
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <h2>Contact</h2>
        <div className="content-container">
            <p>
            You can contact me via email or social media.           
                   email: ziyayevaziz6@gmail.com
                tg: @shad0w_AAA
            </p>
            
        </div>
      </section>
    </>
  );
}

export default Navbar;
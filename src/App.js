import Hero from './Hero';
import ProjectExplorer from './ProjectExplorer';
import Toolkit from './Toolkit';
import './App.css';

const SITE_NAME = 'Karla McLeod';
const CONTACT_EMAIL = 'mcleod.karla@gmail.com';
const GITHUB_URL = 'https://github.com/kmcleod81';

// To add a screenshot, put it in public/projects and set image to its path.
// Leave source or demo empty to hide that link.
const projects = [
  {
    title: 'Friendlings',
    tags: ['React Native', 'Expo', 'JavaScript'],
    text: 'A virtual pet for your phone, playable in the browser too. Pick one of six creatures, each with its own world and mini-game, and care for it as the sky follows the real time of day.',
    image: '/projects/friendlings.jpg',
    source: 'https://github.com/kmcleod81/friendlings',
    demo: 'https://friendlings.vercel.app/',
  },
  {
    title: 'Kick-Tout',
    tags: [
      'JavaScript',
      'React',
      'Bootstrap',
      'Node.js',
      'Express',
      'MySQL',
      'Sequelize',
    ],
    text: "A marketplace where shoe lovers can buy, sell and trade consignment shoes. Originally built with a team of five. I've since redesigned, secured and modernized it on my own.",
    image: '/projects/kick-tout.jpg',
    source: 'https://github.com/kmcleod81/kick-tout',
    demo: 'https://kick-tout.vercel.app/feed',
  },
  {
    title: 'Eat Da Burger!',
    tags: ['JavaScript', 'Handlebars', 'Node.js', 'Express', 'MySQL'],
    text: 'Name a burger, then devour it bite by bite. I first built it in 2020 with my own small ORM, then modernized and redesigned it in 2026.',
    image: '/projects/eat-da-burger.jpg',
    source: 'https://github.com/kmcleod81/burger',
    demo: 'https://burger-mu-teal.vercel.app/',
  },
  {
    title: 'Digital Dude',
    tags: [
      'JavaScript',
      'jQuery',
      'Node.js',
      'Express',
      'MySQL',
      'Sequelize',
    ],
    text: "A retro remake of the original Tamagotchi: hatch a pet, then keep it fed, clean and happy. Built with a team of four. I've since updated and secured it on my own.",
    image: '/projects/digital-dude.jpg',
    source: 'https://github.com/kmcleod81/tamagotchi',
    demo: 'https://tamagotchi-jade.vercel.app/',
  },
  {
    title: 'Weather Dashboard',
    tags: ['JavaScript', 'jQuery', 'Bootstrap', 'REST APIs'],
    text: 'Search any city, or use your location, for current conditions, a 24-hour temperature chart and a 5-day forecast.',
    image: '/projects/weather-dashboard.jpg',
    source: 'https://github.com/kmcleod81/weather-dashboard',
    demo: 'https://kmcleod81.github.io/weather-dashboard/',
  },
];

function App() {
  return (
    <>
      <header className="site-header">
        <a className="site-name" href="#top">
          {SITE_NAME}
        </a>
        <nav aria-label="Main">
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <Hero>
          <p className="label">Web &amp; Mobile Application Developer</p>
          <h1>From concept to code.</h1>
          <p>
            I'm Karla, a developer passionate about building intuitive digital
            experiences through thoughtful design and modern technology.
          </p>
          <p>
            Explore my collection of personal projects, web applications and
            creative experiments.
          </p>
          <div className="hero-actions">
            <a className="button" href="#projects">
              Explore My Work
            </a>
            <a className="button button-outline" href={GITHUB_URL}>
              View GitHub
            </a>
          </div>
        </Hero>

        <section id="projects" className="section">
          <p className="label">01 / Portfolio</p>
          <h2>Things I've built.</h2>
          <p>A collection of ideas brought to life through code.</p>
          <ProjectExplorer projects={projects} />
        </section>

        <div className="band">
          <section id="technologies" className="section">
            <p className="label">02 / Technologies</p>
            <h2>My developer toolkit.</h2>
            <Toolkit />
          </section>
        </div>

        <section id="about" className="section">
          <p className="label">03 / About me</p>
          <h2>The human behind the code.</h2>
          <div className="prose">
            <p>
              I'm Karla McLeod, a web and mobile application developer with a
              background in enterprise development, e-commerce and award-winning
              mobile applications. I work across the stack with React, React
              Native, Node.js and PHP.
            </p>
            <p>
              I enjoy turning complex problems into simple, intuitive digital
              experiences. My work combines modern development practices,
              thoughtful user experience and a curiosity for what's possible
              with technology.
            </p>
            <p>
              Outside of my professional work, I build personal projects to
              explore new technologies, experiment with ideas and create
              applications that solve everyday problems.
            </p>
            <p>
              This portfolio is a collection of those projects — a space to
              share what I've built and what I'm exploring next.
            </p>
          </div>
        </section>

        <div className="band band-dark">
          <section id="contact" className="section">
            <p className="label">04 / Get in touch</p>
            <h2>Let's connect.</h2>
            <p>
              Always open to new ideas, opportunities and conversations about
              technology.
            </p>
            <a className="button" href={`mailto:${CONTACT_EMAIL}`}>
              Contact Me
            </a>
          </section>
        </div>
      </main>

      <footer className="site-footer">
        © {new Date().getFullYear()} {SITE_NAME}
      </footer>
    </>
  );
}

export default App;

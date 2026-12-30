import Laptop from "../components/Laptop";
import Laptop3D from "../Laptop3D";
import "./Hero.css";

function Hero() {
  return (
    <section id="inicio" className="hero">
        <div className="hero-wave">
  <svg viewBox="0 0 1200 500" preserveAspectRatio="none">
    {Array.from({ length: 18 }).map((_, index) => (
      <path
        key={index}
        d={`M -100 ${180 + index * 12}
           C 250 ${-80 + index * 15},
             650 ${500 - index * 10},
             1300 ${100 + index * 12}`}
      />
    ))}
  </svg>
</div>

<div className="hero-wave hero-wave-secondary">
  <svg viewBox="0 0 1200 500" preserveAspectRatio="none">
    {Array.from({ length: 12 }).map((_, index) => (
      <path
        key={index}
        d={`M -100 ${350 + index * 10}
           C 250 ${150 + index * 8},
             700 ${550 - index * 8},
             1300 ${250 + index * 10}`}
      />
    ))}
  </svg>
</div>



      <div className="hero-content">

        <span className="hero-label">
          <span className="label-line"></span>
          PORTFÓLIO
        </span>

    <h1>
  Diogo
  <span>Camargo</span>
</h1>

        <p className="hero-description">
          Desenvolvimento de sistemas,
          interfaces e soluções digitais.
        </p>

        <div className="hero-skills">
          <span>⌘ UI/UX Design</span>
          <span>▰ Desenvolvimento Web</span>
          <span>▣ Sistemas Desktop</span>
        </div>

        <a href="#projetos" className="hero-button">
          Explorar Projetos <span>→</span>
        </a>

      </div>

  <div className="hero-visual">
  <Laptop3D />
</div>

      <div className="scroll-indicator">
        <span>↓</span>
        Role para descobrir mais
      </div>

    </section>
  );
}

export default Hero;

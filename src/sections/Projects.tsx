
import smoraisPainel from "../assets/smorais-painel.webp";
import smoraisProducao from "../assets/smorais-producao.webp";
import smoraisRelatorios from "../assets/smorais-relatorios.webp";
import ingreshowsLogo from "../assets/ingreshows-logo.webp";
import ingreshowsInicio from "../assets/ingreshows-inicio.webp";
import ingreshowsCategorias from "../assets/ingreshows-categorias.webp";
import ingreshowsCompra from "../assets/ingreshows-compra.webp";
import { useEffect, useState } from "react";
import "./Projects.css";

import colabInicio from "../assets/colab-inicio.webp";
import colabPesquisa from "../assets/colab-pesquisa.webp";
import colabAvaliacao from "../assets/colab-avaliacao.webp";
const colabImages = [
  {
    src: colabInicio,
    title: "Tela inicial",
  },
  {
    src: colabPesquisa,
    title: "Pesquisa de empresas",
  },
  {
    src: colabAvaliacao,
    title: "Tela de avaliação",
  },
];

const smoraisImages = [
  { src: smoraisPainel, title: "Painel geral" },
  { src: smoraisProducao, title: "Produção" },
  { src: smoraisRelatorios, title: "Relatórios" },
];


const ingreshowsImages = [
  { src: ingreshowsLogo, title: "Identidade visual" },
  { src: ingreshowsInicio, title: "Página inicial" },
  { src: ingreshowsCategorias, title: "Categorias de eventos" },
  { src: ingreshowsCompra, title: "Reserva de eventos" },
];
function Projects() {
  



const [activeImage, setActiveImage] = useState(0);
const [imageExpanded, setImageExpanded] = useState(false);
const [activeSmoraisImage, setActiveSmoraisImage] = useState(0);
const [smoraisImageExpanded, setSmoraisImageExpanded] = useState(false);
const [activeIngreImage, setActiveIngreImage] = useState(0);
const [ingreImageExpanded, setIngreImageExpanded] = useState(false);
const nextImage = () => {
  setActiveImage((current) => (current + 1) % colabImages.length);
};

const previousImage = () => {
  setActiveImage(
    (current) =>
      (current - 1 + colabImages.length) % colabImages.length
  );
};

const nextSmoraisImage = () => {
  setActiveSmoraisImage(
    (current) => (current + 1) % smoraisImages.length
  );
};

const previousSmoraisImage = () => {
  setActiveSmoraisImage(
    (current) =>
      (current - 1 + smoraisImages.length) % smoraisImages.length
  );
};


const nextIngreImage = () => {
  setActiveIngreImage(
    (current) => (current + 1) % ingreshowsImages.length
  );
};

const previousIngreImage = () => {
  setActiveIngreImage(
    (current) =>
      (current - 1 + ingreshowsImages.length) % ingreshowsImages.length
  );
};
useEffect(() => {
  if (!imageExpanded) return;

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape") {
      setImageExpanded(false);
    }

    if (event.key === "ArrowRight") {
      setActiveImage((current) => (current + 1) % colabImages.length);
    }

    if (event.key === "ArrowLeft") {
      setActiveImage(
        (current) => (current - 1 + colabImages.length) % colabImages.length
      );
    }
  };

  window.addEventListener("keydown", handleKeyDown);

  return () => {
    window.removeEventListener("keydown", handleKeyDown);
  };
}, [imageExpanded]);


  return (
    <section id="projetos" className="projects-section">

      <div className="projects-heading">
        <span>PORTFÓLIO / PROJETOS</span>
        <h2>Projetos que transformam ideias em soluções.</h2>
        <p>
          Conheça alguns dos sistemas e plataformas que desenvolvi.
        </p>
      </div>

     <article id="colabscore" className="project-showcase">

        <div className="project-info">
          <span className="project-number">01 / PROJETO</span>

          <h3>COLAB<span>SCORE</span></h3>

          <p className="project-category">
            Plataforma Web
          </p>

          <p className="project-description">
            Uma plataforma de avaliações e experiências
            de empresas, desenvolvida para conectar pessoas
            e informações.
          </p>

          <div className="project-tags">
            <span>Desenvolvimento Web</span>
            <span>Interface Digital</span>
          </div>

          <button className="project-button">
            Ver projeto <span>↗</span>
          </button>
        </div>

    
<div className="project-gallery">

  <div className="gallery-main">

 <img
  key={activeImage}
  src={colabImages[activeImage].src}
  alt={colabImages[activeImage].title}
  className="gallery-image"
  onClick={() => setImageExpanded(true)}
  title="Clique para ampliar"
/>
    <button
      className="gallery-arrow gallery-previous"
      onClick={previousImage}
      aria-label="Imagem anterior"
    >
      ‹
    </button>

    <button
      className="gallery-arrow gallery-next"
      onClick={nextImage}
      aria-label="Próxima imagem"
    >
      ›
    </button>

    <span className="gallery-counter">
      {String(activeImage + 1).padStart(2, "0")} / {String(colabImages.length).padStart(2, "0")}
    </span>

  </div>

  <div className="gallery-footer">

    <div className="gallery-thumbnails">
      {colabImages.map((image, index) => (
        <button
          key={image.title}
          className={`gallery-thumbnail ${
            activeImage === index ? "active" : ""
          }`}
          onClick={() => setActiveImage(index)}
          aria-label={`Mostrar ${image.title}`}
        >
          <img src={image.src} alt="" />
        </button>
      ))}
    </div>

    <span className="gallery-title">
      {colabImages[activeImage].title}
    </span>

  </div>

</div>


      </article>

   <article id="smorais" className="project-showcase smorais-showcase">

        <div className="project-info">
          <span className="project-number">02 / PROJETO</span>

          <h3>SMORAIS</h3>

          <p className="project-category">
            Sistema de Gestão Empresarial
          </p>

          <p className="project-description">
            Sistema desenvolvido para organizar e integrar
            as operações de uma empresa do setor madeireiro,
            reunindo gestão financeira, compras, produção,
            romaneios e controle operacional.
          </p>

          <div className="project-tags">
            <span>Gestão Empresarial</span>
            <span>React</span>
            <span>Node.js</span>
            <span>PostgreSQL</span>
          </div>

          <button className="project-button">
            Conhecer o projeto <span>↗</span>
          </button>
        </div>

        <div className="project-gallery">
          <div className="gallery-main">

            <img
              key={activeSmoraisImage}
              src={smoraisImages[activeSmoraisImage].src}
              alt={smoraisImages[activeSmoraisImage].title}
              className="gallery-image"
              onClick={() => setSmoraisImageExpanded(true)}
              title="Clique para ampliar"
            />

            <button
              className="gallery-arrow gallery-previous"
              onClick={previousSmoraisImage}
              aria-label="Imagem anterior"
            >
              ‹
            </button>

            <button
              className="gallery-arrow gallery-next"
              onClick={nextSmoraisImage}
              aria-label="Próxima imagem"
            >
              ›
            </button>

            <span className="gallery-counter">
              {String(activeSmoraisImage + 1).padStart(2, "0")} / 03
            </span>

          </div>

          <div className="gallery-footer">

            <div className="gallery-thumbnails">
              {smoraisImages.map((image, index) => (
                <button
                  key={image.title}
                  className={`gallery-thumbnail ${
                    activeSmoraisImage === index ? "active" : ""
                  }`}
                  onClick={() => setActiveSmoraisImage(index)}
                  aria-label={`Mostrar ${image.title}`}
                >
                  <img src={image.src} alt="" />
                </button>
              ))}
            </div>

            <span className="gallery-title">
              {smoraisImages[activeSmoraisImage].title}
            </span>

          </div>
        </div>

      </article>


{imageExpanded && (
  <div
    className="image-lightbox"
    onClick={() => setImageExpanded(false)}
  >
    <button
      className="lightbox-close"
      onClick={() => setImageExpanded(false)}
      aria-label="Fechar imagem"
    >
      ×
    </button>

    <img
      src={colabImages[activeImage].src}
      alt={colabImages[activeImage].title}
      onClick={(event) => event.stopPropagation()}
    />

    <span className="lightbox-title">
      {colabImages[activeImage].title}
    </span>
  </div>
)}
{smoraisImageExpanded && (
  <div
    className="image-lightbox"
    onClick={() => setSmoraisImageExpanded(false)}
  >
    <button
      className="lightbox-close"
      onClick={() => setSmoraisImageExpanded(false)}
      aria-label="Fechar imagem"
    >
      ×
    </button>

    <img
      src={smoraisImages[activeSmoraisImage].src}
      alt={smoraisImages[activeSmoraisImage].title}
      onClick={(event) => event.stopPropagation()}
    />

    <span className="lightbox-title">
      {smoraisImages[activeSmoraisImage].title}
    </span>
  </div>
)}


<article id="ingreshows" className="project-showcase ingreshows-showcase">

  <div className="project-info">
    <span className="project-number">03 / PROJETO</span>

    <h3>INGRE<span>SHOWS</span></h3>

    <p className="project-category">
      Aplicativo Mobile de Eventos
    </p>

    <p className="project-description">
      Aplicativo desenvolvido para facilitar a descoberta
      e a reserva de eventos. A proposta era permitir que
      os usuários explorassem diferentes categorias,
      consultassem informações e reservassem experiências
      diretamente pelo celular.
    </p>

    <div className="project-tags">
      <span>Mobile</span>
      <span>Eventos</span>
      <span>Reservas</span>
      <span>UI Design</span>
    </div>

    <button className="project-button">
      Conhecer o projeto <span>↗</span>
    </button>
  </div>

  <div className="ingre-gallery">

    <div className="ingre-phone-stage">
      <span className="ingre-screen-title">
        {ingreshowsImages[activeIngreImage].title}
      </span>

      <div className="ingre-phone">
        <div className="ingre-phone-side-button"></div>

        <div className="ingre-phone-camera">
          <span></span>
          <span></span>
        </div>

        <div
          className="ingre-phone-screen"
          onClick={() => setIngreImageExpanded(true)}
          title="Clique para ampliar"
        >
          <img
            key={activeIngreImage}
            src={ingreshowsImages[activeIngreImage].src}
            alt={ingreshowsImages[activeIngreImage].title}
            className="ingre-phone-image"
          />
        </div>
      </div>

      <button
        className="gallery-arrow gallery-previous"
        onClick={previousIngreImage}
        aria-label="Imagem anterior"
      >
        ‹
      </button>

      <button
        className="gallery-arrow gallery-next"
        onClick={nextIngreImage}
        aria-label="Próxima imagem"
      >
        ›
      </button>

      <span className="gallery-counter">
        {String(activeIngreImage + 1).padStart(2, "0")} / 04
      </span>
    </div>

    <div className="gallery-thumbnails ingre-thumbnails">
      {ingreshowsImages.map((image, index) => (
        <button
          key={image.title}
          className={`gallery-thumbnail ${
            activeIngreImage === index ? "active" : ""
          }`}
          onClick={() => setActiveIngreImage(index)}
          aria-label={`Mostrar ${image.title}`}
        >
          <img src={image.src} alt="" />
        </button>
      ))}
    </div>

  </div>

</article>




{ingreImageExpanded && (
  <div
    className="image-lightbox"
    onClick={() => setIngreImageExpanded(false)}
  >
    <button
      className="lightbox-close"
      onClick={() => setIngreImageExpanded(false)}
      aria-label="Fechar imagem"
    >
      ×
    </button>

    <img
      src={ingreshowsImages[activeIngreImage].src}
      alt={ingreshowsImages[activeIngreImage].title}
      onClick={(event) => event.stopPropagation()}
    />

    <span className="lightbox-title">
      {ingreshowsImages[activeIngreImage].title}
    </span>
  </div>
)}
    </section>
  );
}

export default Projects;
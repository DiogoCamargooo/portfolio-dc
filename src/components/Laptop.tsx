
import { useState } from "react";
import "./Laptop.css";

const projects = [
  {
    name: "SMORAIS",
    description: "Gestão empresarial para o setor madeireiro.",
    category: "Sistema de Gestão",
    color: "orange",
  },
  {
    name: "COLABSCORE",
    description: "Plataforma de avaliações de empresas.",
    category: "Plataforma Web",
    color: "blue",
  },
  {
    name: "INGRESHOWS",
    description: "Descubra eventos e reserve experiências.",
    category: "Aplicativo Mobile",
    color: "gold",
  },
];

function Laptop() {
  const [activeProject, setActiveProject] = useState(1);
  const [rotation, setRotation] = useState({ x: 3, y: -15 });

const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
  const rect = event.currentTarget.getBoundingClientRect();

  const x = (event.clientY - rect.top) / rect.height;
  const y = (event.clientX - rect.left) / rect.width;

 setRotation({
  x: (0.5 - x) * 8 + 3,
  y: (y - 0.5) * 14 - 15,
});
};

const handleMouseLeave = () => {
  setRotation({ x: 3, y: -15 });
};
  const nextProject = () => {
    setActiveProject((current) => (current + 1) % projects.length);
  };

  const previousProject = () => {
    setActiveProject(
      (current) => (current - 1 + projects.length) % projects.length
    );
  };
  const openProject = () => {
  const projectIds = ["smorais", "colabscore", "ingreshows"];
  const target = document.getElementById(projectIds[activeProject]);

  target?.scrollIntoView({
    behavior: "smooth",
    block: "center",
  });
};

  return (
    <div
  className="laptop-scene"
  onMouseMove={handleMouseMove}
  onMouseLeave={handleMouseLeave}
  style={{
    transform: `perspective(1200px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
  }}
>

      <div className="laptop-screen">

        <div className="screen-topbar">
          <span>DC</span>
          <div className="screen-dots">
            <i />
            <i />
            <i />
          </div>
        </div>

        <div className="screen-content">

      <button
  type="button"
  className="project-arrow left"
  onClick={(event) => {
    event.stopPropagation();
    previousProject();
  }}
>
  ‹
</button>

          <div className="project-cards">
            {projects.map((project, index) => (
              <div
                key={project.name}
                className={`project-card ${
                  index === activeProject ? "active" : ""
                } ${project.color}`}
              >
                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.name}</h3>

                <p>{project.description}</p>

                <button className="project-open" onClick={openProject}>
  Ver Projeto <span>→</span>
</button>
              </div>
            ))}
          </div>

       <button
  type="button"
  className="project-arrow right"
  onClick={(event) => {
    event.stopPropagation();
    nextProject();
  }}
>
  ›
</button>

        </div>

        <div className="screen-indicators">
          {projects.map((project, index) => (
            <button
              key={project.name}
              className={index === activeProject ? "selected" : ""}
              onClick={() => setActiveProject(index)}
              aria-label={`Selecionar ${project.name}`}
            />
          ))}
        </div>

      </div>

      <div className="laptop-base">
        <div className="laptop-keyboard">
          {Array.from({ length: 4 }).map((_, row) => (
            <div className="keyboard-row" key={row}>
              {Array.from({ length: row === 3 ? 10 : 14 }).map((_, key) => (
                <span key={key} />
              ))}
            </div>
          ))}
        </div>

        <div className="laptop-trackpad" />
      </div>

      <div className="laptop-glow" />

    </div>
  );
}

export default Laptop;

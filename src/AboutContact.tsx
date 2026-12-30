

import "./AboutContact.css";
function AboutContact() {
  return (
    <section className="about-contact" id="sobre">
      <div className="about-card">
        <div className="about-content">
          <span className="section-label">QUEM SOU</span>
<h2>Um pouco sobre <span>mim</span></h2>

<p>
  Olá! Meu nome é{" "}
  <span className="about-name">Diogo de Oliveira Camargo</span>,
  tenho 23 anos e sou apaixonado por tecnologia,
  criatividade e desenvolvimento de soluções digitais.
</p>
<p>
  Criei este portfólio com um propósito: tirar ideias
  do papel e transformá-las em projetos reais.
</p>

<p>
  Minha jornada no desenvolvimento acontece com muita
  pesquisa, prática, internet e assistência de inteligência
  artificial. Utilizo essas ferramentas para aprender,
  resolver desafios e acelerar o desenvolvimento, sempre
  buscando entender o que estou construindo.
</p>

<p>
  Gosto de criar sistemas e aplicações que tenham utilidade
  de verdade, com interfaces bem pensadas, funcionalidades
  práticas e atenção à experiência de quem vai utilizar.
</p>

<p>
  Os projetos apresentados aqui representam minha criatividade,
  dedicação e vontade constante de evoluir. Mais do que
  escrever código, gosto de encontrar soluções e transformar
  possibilidades em realidade.
</p>

<strong>
  Ainda estou construindo minha trajetória, e este é apenas
  o começo.
</strong>
        </div>
      </div>

    
<div className="contact-card" id="contato">
  <span className="section-label">VAMOS CONVERSAR?</span>

  <h2>Contato</h2>

  <p>
    Quer conversar, trocar ideias ou conhecer melhor
    meus projetos? Me chama no Instagram!
  </p>

  <a
    href="https://www.instagram.com/"
    target="_blank"
    rel="noreferrer"
    className="instagram-button"
  >
    Instagram ↗
  </a>

  <span className="dc-watermark">DC</span>
</div>

    </section>
  );
}

export default AboutContact;

import React from "react";
import "./App.css";

const integrantes = [
  {
    nome: "Tuanny Thomazelli",
    funcao: "Desenvolvedor(a)",
    foto: "/integrante-1.jpeg",
    link: "https://www.linkedin.com/in/tuanny-thomazelli-a55898322/'",
    inicial: "01"
  },
  
  {
    nome: "Rafaela Paz",
    funcao: "Desenvolvedor(a)",
    foto: "/integrante-2.jpeg",
    link: "https://www.linkedin.com/in/rafaela-silva-da-paz-7492a4324/",
    inicial: "02"
  },
  {
    nome: "Marco Antonio",
    funcao: "Desenvolvedor(a)",
    foto: "/integrante-3.png",
    link: "https://www.linkedin.com/in/marco-s-25b4b5358/",
    inicial: "03"
  },
  {
    nome: "Luis Felipe",
    funcao: "Desenvolvedor(a)",
    foto: "/integrante-4.png",
    link: "https://www.linkedin.com/in/luis-felipe-santos-correia-97b93a3ba/",
    inicial: "04"
  },
  {
    nome: "João Alexandre",
    funcao: "Desenvolvedor(a)",
    foto: "/integrante-5.png",
    link: "https://www.linkedin.com/in/jo%C3%A3o-pereira-6a79b9361/",
    inicial: "05"
  }
];

function App() {
  return (
    <div className="pagina">

      <header className="cabecalho">
       <a href="#inicio" className="logo">
  <img
    src="/logo.jpeg"
    alt="Logo Gestão de Consultas"
    className="logo-imagem"
  />
  <span>GESTÃO DE CONSULTAS</span>
</a>

        <nav>
          <a href="#inicio">Início</a>
          <a href="#sobre">Sobre o projeto</a>
          <a href="#equipe">Nossa equipe</a>
        </nav>
      </header>

      <main>

        {/* APRESENTAÇÃO */}
        <section className="inicio" id="inicio">
          <div className="inicio-conteudo">
            <span className="etiqueta">
              PROJETO SEMESTRAL
            </span>

            <h1>
              Tecnologia e cuidado
              <br />
              em um só lugar.
            </h1>

            <p>
              Conheça o Gestão de Consultas, um projeto desenvolvido
              para tornar o processo de agendamento mais simples,
              organizado e acessível.
            </p>

            <a href="#sobre" className="botao">
              Conheça nosso projeto <span>→</span>
            </a>
          </div>

          <div className="inicio-destaque">
  <img
    src="/logo.jpeg"
    alt="Logo Gestão de Consultas"
    className="logo-destaque"
  />

  <h2>Gestão de Consultas</h2>

  <p>Organização, praticidade e inovação.</p>
</div>
        </section>

        {/* SOBRE O PROJETO */}
        <section className="sobre" id="sobre">
          <div className="titulo-secao">
            <span>CONHEÇA NOSSA IDEIA</span>
            <h2>Sobre o projeto</h2>
          </div>

          <div className="sobre-conteudo">
            <div className="sobre-card">
              <span className="numero">01</span>
              <h3>O que é o projeto?</h3>
              <p>
                O Gestão de Consultas é um sistema desenvolvido
                para facilitar a organização e o gerenciamento
                de agendamentos, aproximando pacientes e clínica
                por meio da tecnologia.
              </p>
            </div>

            <div className="sobre-card">
              <span className="numero">02</span>
              <h3>Por que criamos?</h3>
              <p>
                A proposta surgiu da necessidade de melhorar
                os processos de agendamento, que muitas vezes
                dependem de ligações, mensagens e atendimentos
                manuais, podendo gerar atrasos e dificuldades
                de comunicação.
              </p>
            </div>

            <div className="sobre-card">
              <span className="numero">03</span>
              <h3>Nosso objetivo</h3>
              <p>
                Desenvolver uma solução prática e acessível,
                que centralize as informações, facilite o
                gerenciamento dos horários e proporcione
                uma experiência melhor para os usuários.
              </p>
            </div>
          </div>
        </section>

        {/* EQUIPE */}
        <section className="equipe" id="equipe">
          <div className="titulo-secao">
            <span>QUEM ESTÁ POR TRÁS</span>
            <h2>Conheça nossa equipe</h2>
            <p>
              Cada integrante contribuiu com suas ideias,
              conhecimentos e habilidades para tornar
              este projeto realidade.
            </p>
          </div>

          <div className="equipe-lista">
            {integrantes.map((integrante) => (
              <a
                href={integrante.link}
                target="_blank"
                rel="noopener noreferrer"
                className="integrante"
                key={integrante.inicial}
                aria-label={`Conheça o portfólio de ${integrante.nome}`}
              >
                <div className="foto-moldura">
                  <span className="foto-fallback">
                    {integrante.inicial}
                  </span>

                  <img
                    src={integrante.foto}
                    alt={`Foto de ${integrante.nome}`}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />

                  <div className="foto-overlay">
                    <span>↗</span>
                    <p>Ver portfólio</p>
                  </div>
                </div>

                <h3>{integrante.nome}</h3>
                <span className="funcao">
                  {integrante.funcao}
                </span>

                <span className="link-perfil">
                  Conheça-me →
                </span>
              </a>
            ))}
          </div>

          <p className="aviso-equipe">
            <span>↗</span> Clique na foto de cada integrante
            para conhecer seu portfólio individual!
          </p>
        </section>

        {/* RODAPÉ */}
        <footer>
         <div className="footer-logo">
  <img
    src="/logo.jpeg"
    alt="Logo Gestão de Consultas"
    className="logo-imagem"
  />
  <span>GESTÃO DE CONSULTAS</span>
</div>

          <p>
            Desenvolvido com dedicação e tecnologia por nossa equipe.
          </p>

          <span className="copyright">
            © 2026 — Projeto Semestral
          </span>
        </footer>

      </main>
    </div>
  );
}

export default App;

import { useRef } from 'react';
import { clinic, gallery, navigation, procedures } from './content';
import { Brand, Header } from './components/Header';
import { HeroLight } from './components/HeroLight';
import { Results } from './components/Results';
import { Gallery } from './components/Gallery';
import { InstagramCarousel } from './components/InstagramCarousel';

function BookingLink({ children = 'Agendar minha avaliação', className = '' }) {
  return <a className={`button button--primary ${className}`} href={clinic.whatsapp} target="_blank" rel="noreferrer">{children}</a>;
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <HeroLight />
      <div className="shell hero-inner">
        <div className="hero-copy">
          <p className="eyebrow hero-kicker">Harmonização facial em Itaboraí</p>
          <h1 id="hero-title">Realço sua beleza <em>com naturalidade.</em></h1>
          <p className="hero-description">Um plano de cuidado feito para você, que valoriza seus traços e respeita a sua maneira de se expressar.</p>
          <div className="hero-actions">
            <BookingLink />
            <a className="text-link" href="#procedimentos">Conhecer os procedimentos</a>
          </div>
        </div>
        <figure className="hero-figure">
          <div className="portrait-frame">
            <img src="/images/retrato.jpg" alt="Retrato da Dra. Camila Marçal em seu consultório" width="1206" height="1507" fetchPriority="high" />
          </div>
          <figcaption className="portrait-caption"><span>Dra. Camila Marçal</span><span>{clinic.registration}</span></figcaption>
        </figure>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="sobre" className="about-section section-padding" aria-labelledby="about-title">
      <div className="shell split-section">
        <div>
          <p className="eyebrow">Sobre a profissional</p>
          <h2 id="about-title">Dra. Camila <em>Marçal.</em></h2>
        </div>
        <div className="about-copy">
          <p>Cirurgiã-dentista com atuação em harmonização facial em Itaboraí. Meu trabalho começa pela escuta e pela avaliação dos seus traços, para planejar o cuidado de acordo com o que faz sentido para você.</p>
          <a className="text-link" href={gallery[1].url} target="_blank" rel="noreferrer">Conheça meu trabalho no Instagram</a>
        </div>
      </div>
    </section>
  );
}

function Procedures() {
  return (
    <section id="procedimentos" className="procedures-section section-padding" aria-labelledby="procedures-title">
      <div className="shell split-section">
        <div>
          <p className="eyebrow">Procedimentos</p>
          <h2 id="procedures-title">Cuidado pensado <em>para cada rosto.</em></h2>
          <p className="body-copy">Na avaliação, conversamos sobre seus objetivos e sobre as opções que podem fazer sentido para você.</p>
        </div>
        <div className="procedure-list">
          {procedures.map((procedure, index) => (
            <details key={procedure.title} open={index === 0}>
              <summary><h3>{procedure.title}</h3><span className="details-icon" aria-hidden="true" /></summary>
              <p>{procedure.description}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Method() {
  return (
    <section className="method-section section-padding" aria-labelledby="method-title">
      <div className="shell">
        <p className="eyebrow">Método Marçal</p>
        <h2 id="method-title">Da avaliação <em>ao acompanhamento.</em></h2>
        <div className="method-grid">
          <div><h3>Escuta e avaliação</h3><p>Conversamos sobre o que você deseja valorizar, seu histórico e sua rotina.</p></div>
          <div><h3>Planejamento facial</h3><p>Os procedimentos são definidos a partir da avaliação, respeitando suas proporções e sua expressão.</p></div>
          <div><h3>Cuidado após a consulta</h3><p>Você recebe orientações sobre cuidados e retorno de acordo com o plano definido na consulta.</p></div>
        </div>
      </div>
    </section>
  );
}

function EverydayCare() {
  return (
    <section className="care-section section-padding" aria-labelledby="care-title">
      <div className="shell split-section">
        <div>
          <p className="eyebrow">Estética e autocuidado</p>
          <h2 id="care-title">O cuidado continua <em>no dia a dia.</em></h2>
        </div>
        <div className="care-copy">
          <p>Uma rotina de cuidado com a pele compatível com seus hábitos ajuda a dar continuidade ao que foi conversado na consulta. Na avaliação, você pode tirar dúvidas sobre essa rotina e sobre os cuidados indicados para o seu caso.</p>
          <a className="text-link" href={clinic.maps} target="_blank" rel="noreferrer">Consultar avaliações no Google Maps</a>
        </div>
      </div>
    </section>
  );
}

function Location() {
  const mapQuery = encodeURIComponent(`${clinic.street}, ${clinic.city}`);
  return (
    <section id="localizacao" className="location-section section-padding" aria-labelledby="location-title">
      <div className="shell location-grid">
        <div>
          <p className="eyebrow">Localização</p>
          <h2 id="location-title">Atendimento <em>em Itaboraí.</em></h2>
          <address><strong>{clinic.street}</strong><br />{clinic.city}</address>
          <p className="body-copy">Agende sua avaliação pelo WhatsApp.</p>
          <div className="location-actions">
            <BookingLink />
            <a className="text-link" href={clinic.maps} target="_blank" rel="noreferrer">Como chegar</a>
          </div>
        </div>
        <iframe className="map" title="Endereço do consultório da Dra. Camila Marçal no mapa" src={`https://maps.google.com/maps?q=${mapQuery}&output=embed`} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" />
      </div>
    </section>
  );
}

function Footer() {
  const privacy = useRef(null);
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-top">
          <h2>Vamos conversar <em>sobre seu cuidado?</em></h2>
          <BookingLink className="button--light" />
        </div>
        <div className="footer-links">
          <div><Brand /><p>{clinic.registration}</p></div>
          <nav aria-label="Navegação do rodapé">
            {navigation.map(({ id, title }) => <a href={`#${id}`} key={id}>{title}</a>)}
          </nav>
          <nav aria-label="Contato e privacidade">
            <a href={clinic.instagram} target="_blank" rel="noreferrer">@dracamila.marcal</a>
            <a href={clinic.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
            <button type="button" onClick={() => privacy.current.showModal()}>Privacidade</button>
          </nav>
        </div>
        <p className="footer-copyright">© {new Date().getFullYear()} {clinic.name}</p>
      </div>
      <dialog ref={privacy} className="media-dialog privacy-dialog" aria-labelledby="privacy-title">
        <div className="dialog-heading">
          <h3 id="privacy-title">Privacidade</h3>
          <button className="close-dialog" type="button" aria-label="Fechar aviso de privacidade" onClick={() => privacy.current.close()}>×</button>
        </div>
        <p>Esta página não possui formulários. O mapa incorporado é fornecido pelo Google. Ao abrir Instagram, WhatsApp ou Google Maps, o uso desses serviços segue suas respectivas políticas de privacidade.</p>
      </dialog>
    </footer>
  );
}

export function App() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <div className="splash" aria-hidden="true"><img src="/images/logo-transparente.png" alt="" width="1254" height="1254" /></div>
      <Header />
      <main id="conteudo">
        <div id="inicio"><Hero /></div>
        <About />
        <Procedures />
        <Method />
        <Results />
        <EverydayCare />
        <Gallery />
        <InstagramCarousel />
        <Location />
      </main>
      <Footer />
    </>
  );
}

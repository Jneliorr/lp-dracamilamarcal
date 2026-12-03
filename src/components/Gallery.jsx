import { useRef, useState } from 'react';
import { gallery } from '../content';

export function Gallery() {
  const dialog = useRef(null);
  const [index, setIndex] = useState(0);
  const item = gallery[index];

  function openPhoto(photoIndex) {
    setIndex(photoIndex);
    dialog.current.showModal();
  }

  function changePhoto(direction) {
    setIndex((current) => (current + direction + gallery.length) % gallery.length);
  }

  function navigateOnArrow(event) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      changePhoto(event.key === 'ArrowLeft' ? -1 : 1);
    }
  }

  return (
    <section id="consultorio" className="gallery-section section-padding" aria-labelledby="gallery-title">
      <div className="shell gallery-layout">
        <div className="gallery-intro">
          <p className="eyebrow">Galeria</p>
          <h2 id="gallery-title">Conheça <em>o consultório.</em></h2>
          <p className="body-copy">Veja o espaço onde a Dra. Camila atende em Itaboraí e acompanhe sua rotina profissional no Instagram.</p>
          <a className="text-link" href="#localizacao">Endereço e como chegar</a>
        </div>
        <div className="gallery-grid">
          {gallery.map((photo, photoIndex) => (
            <figure className="gallery-item" key={photo.src}>
              <button type="button" onClick={() => openPhoto(photoIndex)} aria-label={`Ampliar: ${photo.title}`}>
                <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async" />
                <span className="photo-expand" aria-hidden="true">+</span>
              </button>
              <figcaption><a href={photo.url} target="_blank" rel="noreferrer">{photo.title}</a></figcaption>
            </figure>
          ))}
        </div>
      </div>

      <dialog ref={dialog} className="media-dialog gallery-dialog" aria-labelledby="photo-title" onKeyDown={navigateOnArrow} onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
        <div className="dialog-heading">
          <h3 id="photo-title" aria-live="polite">{item.title}</h3>
          <button className="close-dialog" type="button" aria-label="Fechar foto" onClick={() => dialog.current.close()}>×</button>
        </div>
        <img className="lightbox-image" src={item.src} alt={item.alt} loading="lazy" />
        <div className="lightbox-controls">
          <button className="text-link" type="button" onClick={() => changePhoto(-1)}>Anterior</button>
          <a className="text-link" href={item.url} target="_blank" rel="noreferrer">Abrir no Instagram</a>
          <button className="text-link" type="button" onClick={() => changePhoto(1)}>Próxima</button>
        </div>
      </dialog>
    </section>
  );
}

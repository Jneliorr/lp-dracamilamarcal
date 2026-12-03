import { useState } from 'react';
import { results } from '../content';

function ResultCard({ item }) {
  const [position, setPosition] = useState(50);

  return (
    <article className="result-card">
      <div className="comparison" style={{ '--position': `${position}%` }}>
        <div className="comparison-half comparison-half--after" aria-hidden="true">
          <img alt="" src={item.image} loading="lazy" />
        </div>
        <div className="comparison-half comparison-half--before" aria-hidden="true">
          <img alt="" src={item.image} loading="lazy" />
        </div>
        <span className="result-label result-label--before" aria-hidden="true">Antes</span>
        <span className="result-label result-label--after" aria-hidden="true">Depois</span>
        <span className="comparison-divider" aria-hidden="true"><span>‹ ›</span></span>
        <input
          type="range"
          min="0"
          max="100"
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          aria-label={`Comparar imagens de ${item.title.toLowerCase()}`}
          aria-valuetext={`${position}% da foto de antes`}
        />
      </div>
      <div className="result-description">
        <h3>{item.title}</h3>
        <a className="text-link" href={item.url} target="_blank" rel="noreferrer">Ver publicação<span className="sr-only"> de {item.title.toLowerCase()}</span></a>
      </div>
    </article>
  );
}

export function Results() {
  return (
    <section id="resultados" className="results-section section-padding" aria-labelledby="results-heading">
      <div className="shell">
        <div className="section-heading results-heading">
          <div>
            <p className="eyebrow">Resultados</p>
            <h2 id="results-heading">Antes <em>e depois.</em></h2>
          </div>
          <p>Arraste o controle sobre cada foto ou use as setas do teclado. Os resultados variam de pessoa para pessoa.</p>
        </div>
        <div className="results-grid">
          {results.map((item) => <ResultCard item={item} key={item.image} />)}
        </div>
      </div>
    </section>
  );
}

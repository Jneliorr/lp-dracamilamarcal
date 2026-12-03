import { clinic, instagramPosts } from '../content';
import { ThreeDPhotoCarousel } from '@/components/ui/3d-carousel';

export function InstagramCarousel() {
  return (
    <section id="instagram" className="instagram-section section-padding" aria-labelledby="instagram-title">
      <div className="shell">
        <div className="instagram-heading">
          <p className="eyebrow">Instagram</p>
          <h2 id="instagram-title">Publicações <em>da Camila.</em></h2>
        </div>
        <ThreeDPhotoCarousel photos={instagramPosts} />
        <div className="instagram-profile">
          <a className="text-link" href={clinic.instagram} target="_blank" rel="noreferrer">Ver perfil no Instagram</a>
        </div>
      </div>
    </section>
  );
}

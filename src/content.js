export const clinic = {
  name: 'Dra. Camila Marçal',
  registration: 'CRO-RJ 46173',
  instagram: 'https://www.instagram.com/dracamila.marcal/',
  maps: 'https://maps.app.goo.gl/BhtSRb74NWLhpbqn8',
  street: 'Rua Dr. Pereira dos Santos, 107, sala 1001',
  city: 'Centro, Itaboraí – RJ, 24800-041',
  whatsapp: 'https://wa.me/5521999986677?text=' + encodeURIComponent(
    'Olá, Dra. Camila! Conheci seu site e gostaria de agendar uma avaliação.',
  ),
};

export const navigation = [
  { id: 'sobre', title: 'Sobre' },
  { id: 'procedimentos', title: 'Procedimentos' },
  { id: 'resultados', title: 'Resultados' },
  { id: 'consultorio', title: 'Consultório' },
  { id: 'instagram', title: 'Instagram' },
];

export const procedures = [
  {
    title: 'Harmonização facial Full Face',
    description: 'Avaliação do rosto como um todo para planejar os pontos de atenção de acordo com suas proporções e seus objetivos.',
  },
  {
    title: 'Toxina botulínica',
    description: 'Uma opção para suavizar linhas de expressão. Na consulta, a indicação é avaliada de acordo com a sua expressão e suas expectativas.',
  },
  {
    title: 'Harmonização facial masculina',
    description: 'Planejamento individual para valorizar as proporções e os contornos do rosto de acordo com os traços de cada paciente.',
  },
];

export const results = [
  {
    title: 'Harmonização facial Full Face',
    image: '/images/resultado-full-face.jpg',
    url: 'https://www.instagram.com/p/DBHtw8txxSX/',
  },
  {
    title: 'Embelezamento facial',
    image: '/images/resultado-natural.jpg',
    url: 'https://www.instagram.com/p/Cu0O9JSsPUE/',
  },
  {
    title: 'Harmonização facial masculina',
    image: '/images/resultado-masculino.jpg',
    url: 'https://www.instagram.com/p/Dd_xtvbxbF2/',
  },
];

export const gallery = [
  {
    title: 'Consultório em Itaboraí',
    src: '/images/consultorio.jpg',
    alt: 'Dra. Camila Marçal ao lado da cadeira de atendimento no consultório',
    url: 'https://www.instagram.com/p/DHjtjb6M6si/?img_index=4',
    width: 1440,
    height: 1800,
  },
  {
    title: 'Dra. Camila no Instagram',
    src: '/images/destaque.jpg',
    alt: 'Publicação da Dra. Camila Marçal sobre toxina botulínica',
    url: 'https://www.instagram.com/p/DfqEIKqoCD6/',
    width: 3072,
    height: 4096,
  },
];

function instagramPost(code, title, type = 'p') {
  return {
    title,
    src: `/images/instagram/${code}.jpg`,
    url: `https://www.instagram.com/${type}/${code}/`,
    isReel: type === 'reel',
  };
}

export const instagramPosts = [
  gallery[0],
  instagramPost('Df8KKz9IT1I', 'Cuidado e individualidade', 'reel'),
  instagramPost('DgJPITWI4u9', 'Harmonização facial na maturidade'),
  { ...gallery[1], title: 'Toxina botulínica com a Dra. Camila' },
  instagramPost('DgQtDj9I88O', 'Planejamento Full Face', 'reel'),
  ...results.map(({ image, title, url }) => ({ src: image, title, url })),
  instagramPost('DfnhBmSIPMi', 'Definição e proporções faciais'),
  instagramPost('DfavQ2DIchF', 'Naturalidade nos detalhes'),
  instagramPost('Df3DM7noAAv', 'Reação ao antes e depois', 'reel'),
  instagramPost('DfYDgQaoM2z', 'Método Marçal Full Face'),
  instagramPost('DfGC7fUIXwN', 'Harmonia entre os traços'),
  instagramPost('DKvHr-6MHpl', 'Antes e depois do contorno facial'),
  instagramPost('DeSnqAbob2_', 'Uma semana no consultório', 'reel'),
];

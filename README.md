# Dra. Camila Marçal

Landing page em React, Vite e Tailwind CSS. O efeito de luz da capa usa WebGL nativo com shaders GLSL e tem uma alternativa estática para navegadores sem WebGL.

## Executar

Use Node.js 20.19+ na linha 20 ou 22.12+.

```sh
npm ci
npm run dev
```

O Vite informa a URL local. Para gerar a versão de produção, execute `npm run build`. Para testar a versão gerada em `dist`, execute `npm run preview`.

## Editar conteúdo

Os dados de contato, tratamentos, resultados e links de origem estão em `src/content.js`. As imagens ficam em `public/images`. Ao trocar um comparativo, use uma imagem quadrada com as duas fotografias de mesma largura, com o antes na metade esquerda e o depois na direita. A galeria exibe o arquivo integral. O comparador sobrepõe as duas metades sem filtros.

O retrato da capa é do segundo item do carrossel do consultório. A galeria usa o quarto item e a publicação fornecida para o destaque profissional. O monograma em `public/images/logo-transparente.png` foi recuperado da imagem anexada.

O carrossel do Instagram usa a lista `instagramPosts` de `src/content.js`. As prévias ficam no projeto, e cada item leva à publicação de origem. Para atualizar a seleção, edite essa lista e os arquivos de imagem em `public/images/instagram`.

O componente TypeScript do carrossel está em `src/components/ui/3d-carousel.tsx`, com Framer Motion e estilos em `src/styles.css`. A pasta `components/ui` reúne componentes de interface reutilizáveis. O projeto já usa Tailwind e tem suporte TypeScript via `tsconfig.json`. Execute `npx tsc --noEmit` para conferir os tipos. Para adicionar componentes shadcn futuramente, execute `npx shadcn@latest init` na raiz e selecione o projeto Vite.

O endereço e o telefone também aparecem nos dados estruturados de `index.html`. Na publicação, configure `og:image` com a URL absoluta do retrato no domínio final.

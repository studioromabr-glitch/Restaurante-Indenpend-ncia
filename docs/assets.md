# Imagens e fontes

## Logo

`public/images/logo-original.png` é uma cópia sem alteração da imagem enviada pelo usuário. O recorte circular de apresentação é feito em CSS; o arquivo original foi preservado. O favicon tipográfico é somente um identificador simplificado para a aba do navegador.

## Fotografia ilustrativa

As três fotografias foram criadas com a ferramenta integrada `image_gen`, em 16/12/2026, para esta proposta. Os arquivos de uso no projeto são:

- `public/images/comida-caseira.webp`
- `public/images/frango-grelhado.webp`
- `public/images/salada.webp`

Não representam pratos fotografados no estabelecimento. A página informa que são imagens ilustrativas. Os originais gerados permanecem no diretório padrão de geração do Codex; as versões WebP estão dentro do repositório e não dependem desses originais para executar o site. A conversão de formato conserva a composição das imagens.

### Prompt: comida caseira

> Use case: photorealistic-natural. Asset type: website hero photograph for a traditional Brazilian lunch restaurant. Create one beautiful editorial photograph, landscape 3:2. An abundant Brazilian home-style lunch served on a white ceramic plate: fluffy white rice, brown carioca beans, tender braised beef with golden cassava pieces, finely sliced sautéed collard greens, a little farofa. A tiny separate terracotta bowl of beans is softly visible toward the back. On a dark warm brown wooden table, a folded cream linen napkin and understated cutlery. Natural soft side window light, warm appetizing realistic food, rich caramel browns and fresh greens, candid culinary magazine quality, natural imperfections, close-up at 45 degree angle, plate fills most of frame and is on the right-center. No people, no hands, no text, no logo, no watermark. This is illustrative food photography, not a depiction of an actual restaurant.

### Prompt: frango grelhado

> Use case: photorealistic-natural. Asset type: illustrative food photograph for Brazilian home-style restaurant website card. Landscape 3:2, close 45 degree angle view of a generous white ceramic plate containing a golden grilled chicken breast with delicate sear marks, fluffy white rice, brown beans, golden roasted potatoes and simple lettuce and tomato salad. A warm brown rustic wooden table, soft natural window lighting, appetizing, realistic food, understated Brazilian family restaurant atmosphere. Plate fills most of the frame, cinematic but natural, beautifully textured. No people, no hands, no branding, no text, no watermark.

### Prompt: salada

> Use case: photorealistic-natural. Asset type: illustrative food photograph for Brazilian traditional lunch restaurant website card. Landscape 3:2, close-up 45 degree angle of a generous shallow cream ceramic bowl with a fresh simple Brazilian salad: green lettuce, tomato wedges, grated carrot, cucumber slices, thin red onion, olive oil glistening lightly. Rustic warm brown wooden table, soft natural side window light, few naturally scattered herbs, honest simple everyday lunch, fresh colors and realistic texture. No people, no hands, no branding, no text, no watermark.

## Fotografia de bebidas

`public/images/bebidas.webp` foi gerada pela ferramenta integrada `image_gen` em 16/12/2026 e convertida para WebP com FFmpeg, preservando a composição. A imagem é ilustrativa e não confirma a disponibilidade dos produtos. O original foi preservado em `C:/Users/rapha/.codex/generated_images/01a27f43-7be6-71a0-9e47-b17eb6a18b49/exec-6e11f347-412a-4ab5-b1ce-66295e68eece.png`.

### Prompt final: bebidas

> Use case: photorealistic-natural. Asset type: illustrative editorial photograph for the drinks page of a traditional Brazilian lunch restaurant website. Landscape 3:2. A beautiful simple table scene: a clear glass of orange juice with tiny natural condensation droplets, another clear glass of chilled water, a small plain unbranded glass bottle, a cut fresh orange at the side, folded cream linen and a subtle glimpse of a lunch plate softly out of focus at the far back. Rustic warm espresso brown wooden table, soft natural side window light, honey gold highlights and warm terracotta tones, honest appetizing everyday Brazilian family lunch atmosphere. Close 45 degree angle, main glasses centered, realistic glass reflections, tactile natural textures. No people, no hands, no branding, no visible text, no logos, no watermark. This is illustrative imagery, not a photo of a real restaurant or a statement of confirmed product availability.

## Fontes e ícones

Cormorant Garamond e DM Sans foram obtidas do Google Fonts e são servidas localmente, com licenças SIL Open Font License em `public/fonts/`. Não há solicitação ao Google Fonts durante a navegação. Os ícones são do pacote `lucide-react`, distribuído sob licença ISC.

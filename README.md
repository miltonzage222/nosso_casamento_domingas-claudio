# Convite Digital de Casamento

Convite digital responsivo desenvolvido com React, TypeScript e Vite para o casamento de Claúdio e Domingas.

## Funcionalidades

- Página inicial com contagem regressiva
- História dos noivos
- Local, igreja e programação do evento
- Galeria de fotos
- Confirmação de presença enviada pelo WhatsApp
- Menu responsivo para celular

## Requisitos

- Node.js 18 ou superior
- npm

## Como executar o projeto

1. Abra o terminal na pasta do projeto.
2. Instale as dependências:

```bash
npm install
```

3. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

4. Acesse o endereço exibido pelo Vite, normalmente `http://localhost:5173`.

## Personalização

Edite o arquivo [src/data.ts](src/data.ts) para alterar os principais dados do convite:

- nomes e monograma
- data e horário
- local da recepção
- igreja
- links do Google Maps
- número do WhatsApp
- programação
- texto sobre traje e presentes
- história do casal
- fotos da galeria

O número do WhatsApp deve ser informado com o DDI e o DDD, contendo somente dígitos. Exemplo: `244927793221`.

## Como trocar as fotos

Coloque as novas imagens na pasta [public](public/) e atualize os caminhos no array `gallery` do arquivo [src/data.ts](src/data.ts).

Exemplo:

```ts
{
  label: "Nosso momento",
  src: "/casal-1.jpeg",
  tone: "linear-gradient(135deg,#efe6d6,#d9c7a5 60%,#f7f1e6)",
}
```

Cada arquivo deve ter o caminho começando com `/`, por exemplo:

- `/casal-1.jpeg`
- `/fotos/cerimonia.jpg`
- `/fotos/recepcao.jpg`

## Comandos disponíveis

```bash
npm run dev
npm run build
npm run preview
```

- `npm run dev`: inicia o ambiente de desenvolvimento.
- `npm run build`: gera a versão pronta para publicação na pasta `dist`.
- `npm run preview`: mostra localmente a versão gerada em `dist`.

## Publicação

Execute:

```bash
npm run build
```

O resultado será criado em [dist](dist/). Envie o conteúdo dessa pasta para qualquer hospedagem estática, como Netlify, GitHub Pages, Firebase Hosting ou serviços semelhantes.

Se a publicação será feita em um subdiretório do domínio, configure o `base` do Vite no arquivo [vite.config.ts](vite.config.ts). Exemplo:

```ts
export default defineConfig({
  base: "/nome-do-site/",
  plugins: [react()],
});
```

## Estrutura do projeto

```text
public/          Imagens disponíveis publicamente
src/
  components/   Componentes da interface
  data.ts       Dados e textos personalizáveis
  App.tsx       Composição das seções
  main.tsx      Ponto de entrada do React
  styles.css    Estilos principais
dist/           Versão pronta para publicação
```

# RH / Vue 3

[Read in English](./README.md)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE) ![Free](https://img.shields.io/badge/price-free-brightgreen)

App de RH em Vue 3 + Tailwind: site de carreiras com vagas, e área autenticada com dashboard (headcount, turnover, absenteísmo, custo de folha), funcionários, recrutamento (ATS kanban de candidatos), ponto e jornada, férias e ausências, folha e configurações. i18n pt-BR/en/es, PWA, dark mode.

## Destaques

- Recrutamento (ATS): kanban de candidatos por etapa
- Funcionários com perfil, departamentos e filtros
- Ponto/jornada, férias e ausências com aprovação
- Dashboard: headcount, turnover, absenteísmo, folha
- i18n pt-BR/en/es, PWA, dark mode

## Telas em destaque

- Vagas: Carreiras e candidatura
- Recrutamento: Kanban ATS de candidatos
- Funcionários: Perfil e departamentos
- Dashboard: Headcount e turnover

## Stack

- Vue 3
- TypeScript
- Vite 6
- Tailwind CSS v4
- Pinia
- Vue Router 4
- ApexCharts
- VeeValidate

## Requisitos

- Node.js 20 ou mais novo, com npm

## Como rodar

```bash
npm install
npm run dev
```

O servidor de desenvolvimento mostra a URL local para abrir.

Conta de demonstração:

- `rh@empresa.com` / `demo123`

## Build de produção

```bash
npm run build
```

Gera o pacote de produção em `dist/`; para conferir localmente, `npm run preview`. Qualquer hospedagem estática serve; para as rotas no cliente, redirecione caminhos desconhecidos para `index.html`.

## Estrutura do projeto

```
src/
├── assets/  styles
├── components/  app, hr, layout, ui
├── composables/
├── data/
├── i18n/  locales
├── lib/
├── router/
├── stores/
├── views/  app, public
```

## Outras tecnologias

Este template também existe em outras 4 tecnologias, com as mesmas telas e a mesma identidade visual. Todas são gratuitas:

- React 19: https://github.com/danilo62x/hr-react
- Angular 19: https://github.com/danilo62x/hr-angular
- Laravel 11: https://github.com/danilo62x/hr-laravel
- HTML estático: https://github.com/danilo62x/hr-html

Mais templates gratuitos (painéis admin, sistemas por segmento e apps Flutter): https://github.com/danilo62x?tab=repositories

## Licença

[MIT](./LICENSE), copyright 2026 Danilo Quinelato.

# Oli Entregas — Frontend

Interface web do sistema de gerenciamento e otimização de entregas do Oli.

## Tecnologias

- [React 19](https://react.dev/)
- [TypeScript 6](https://www.typescriptlang.org/)
- [Vite 8](https://vitejs.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [React Router DOM 7](https://reactrouter.com/)
- [Axios](https://axios-http.com/)

## Pré-requisitos

- [Node.js](https://nodejs.org/) 18 ou superior
- npm 9 ou superior
- Backend rodando em `http://localhost:8080` (veja o README do backend)

## Instalação e execução

```bash
# 1. Acesse a pasta do frontend
cd frontend

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npm run dev
```

A aplicação estará disponível em **http://localhost:5173**.

## Scripts disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Inicia o servidor de desenvolvimento com hot-reload |
| `npm run build` | Gera o build de produção na pasta `dist/` |
| `npm run preview` | Pré-visualiza o build de produção localmente |
| `npm run lint` | Executa o linter ESLint |

## Estrutura de páginas

| Página | Rota | Descrição |
|--------|------|-----------|
| Login | `/login` | Autenticação do entregador |
| Registro | `/registro` | Cadastro de novo usuário |
| Agenda | `/agenda` | Visão geral dos próximos 5 dias de entregas |
| Cadastro de Pedido | `/pedidos/novo` | Cadastro e edição de pedidos |
| Rotas | `/rotas` | Pedidos do dia ordenados por prioridade (perecíveis primeiro) |

## Configuração

O endereço do backend é definido em `src/services/api.ts`:

```ts
baseURL: 'http://localhost:8080'
```

Altere esse valor caso o backend esteja em outro endereço ou porta.

## Observações

- A autenticação usa JWT armazenado em cookie `httpOnly`, gerenciado automaticamente pelo navegador.
- Ao acessar qualquer rota sem estar autenticado, o sistema redireciona automaticamente para `/login`.
- Os pedidos são exibidos com diferenciação visual por status: entregues, perecíveis, atrasados e normais.

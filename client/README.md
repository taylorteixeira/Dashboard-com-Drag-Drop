# Dashboard Client

Cliente React + TypeScript para o Dashboard com Drag & Drop.

## Tecnologias Utilizadas

- **React 18** com TypeScript
- **Vite** para build e desenvolvimento
- **TailwindCSS** para estilização
- **@dnd-kit** para funcionalidade drag and drop
- **Axios** para comunicação com API

## Estrutura do Projeto

```
client/
├── src/
│   ├── components/
│   │   ├── Card.tsx              # Componente de card individual
│   │   ├── Dashboard.tsx         # Grade de cards com drag & drop
│   │   ├── Carousel.tsx          # Carousel inferior
│   │   └── AddCardButton.tsx     # Botão e modal para adicionar cards
│   ├── services/
│   │   └── cardService.ts        # Serviço de comunicação com API
│   ├── types/
│   │   └── card.ts               # Definições de tipos TypeScript
│   ├── App.tsx                   # Componente principal
│   ├── main.tsx                  # Ponto de entrada
│   └── index.css                 # Estilos globais
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## Funcionalidades

### 1. Grade Responsiva

- **Mobile**: 1 coluna
- **Tablet**: 2 colunas
- **Desktop**: 4 colunas

### 2. Tamanhos de Cards

- **Pequeno**: 128px de altura
- **Médio**: 192px de altura
- **Grande**: 256px de altura

### 3. Drag & Drop

- Arrastar e reordenar cards dentro do dashboard
- Arrastar cards entre dashboard e carousel
- Feedback visual durante o arrasto
- Persistência das mudanças no servidor

### 4. Gerenciamento de Cards

- Adicionar novos cards com modal de criação
- Escolher tamanho ao criar o card
- Remover cards com botão de exclusão
- Sincronização automática com o backend

## Instalação

```bash
# Instalar dependências
npm install

# Modo desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview da build
npm run preview
```

## Configuração

O cliente está configurado para se conectar ao servidor na porta 3001. O proxy do Vite redireciona as requisições `/api` para `http://localhost:3000`.

## Componentes Principais

### Card

Componente individual de card com:

- Título e conteúdo
- Badge de tamanho
- Botão de remoção
- Suporte a drag & drop

### Dashboard

Grade principal com:

- Layout responsivo
- Drag & drop entre cards
- Reordenação de posições

### Carousel

Área inferior com:

- Scroll horizontal
- Drag & drop
- Cards em largura fixa

### AddCardButton

Botão flutuante com modal que permite:

- Inserir título e conteúdo
- Escolher tamanho (Pequeno, Médio, Grande)
- Criar novo card

## API Integration

O cliente se comunica com o servidor através de:

- `GET /api/cards` - Listar todos os cards
- `POST /api/cards` - Criar novo card
- `PUT /api/cards/:id` - Atualizar card
- `DELETE /api/cards/:id` - Remover card
- `POST /api/cards/reorder` - Reordenar múltiplos cards

## Desenvolvimento

O projeto usa ESLint para linting e TypeScript para type checking. Para executar as verificações:

```bash
npm run lint
```

## Observações

- Os erros de TypeScript mostrados são normais antes de instalar as dependências
- Execute `npm install` para resolver os erros de módulos não encontrados
- O servidor backend deve estar rodando na porta 3001 para funcionalidade completa
- O aplicativo tem fallbacks para funcionamento offline se o backend não estiver disponível

#  Dashboard com Drag & Drop

Dashboard interativo com funcionalidade de arrastar e soltar (drag & drop) para gerenciar cards de forma visual e intuitiva.

##  Como Iniciar

### Pré-requisitos

- **Node.js** (versão 16 ou superior)
- **npm** 

### 1️⃣ Clonar o Repositório

```bash
git clone https://github.com/taylorteixeira/Dashboard-com-Drag-Drop.git
cd Dashboard-com-Drag-Drop
```

### 2️⃣ Instalar Dependências

#### Backend
```bash
cd server
npm install
```

#### Frontend
```bash
cd client
npm install
```

### 3️⃣ Iniciar os Servidores

**Você precisa de 2 terminais:**

#### Terminal 1 - Backend (Porta 3001)
```bash
cd server
npm start
```

#### Terminal 2 - Frontend (Porta 5173)
```bash
cd client
npm run dev
```

### 4️⃣ Acessar a Aplicação

Abra seu navegador em: **http://localhost:5173**

## 🎮 Como Usar

### Criar um Card
1. Clique no botão **+** (canto inferior direito)
2. Preencha o título, conteúdo e tamanho
3. Clique em **Criar Card**

### Editar um Card
1. Clique no ícone de **lápis azul** 🖊️
2. Modifique os campos desejados
3. Clique em **Salvar**

### Deletar um Card
1. Clique no ícone de **lixeira vermelho** 🗑️
2. Confirme a exclusão no modal

### Mover Cards
- **Dashboard ↔ Carousel:** Arraste o card entre as áreas
- **Reordenar:** Arraste um card e solte sobre outro para trocar posição

## 🛠️ Tecnologias Utilizadas

### Frontend
- **React 18** - Biblioteca UI
- **TypeScript** - Tipagem
- **Vite** - Build tool
- **Tailwind CSS** - Estilização
- **@dnd-kit** - Drag & Drop
- **Axios** - Requisições HTTP

### Backend
- **Node.js** - Runtime
- **Express** - Framework web
- **SQLite** - Banco de dados

## 📡 API Endpoints

```
GET    /api/cards              # Listar todos os cards
GET    /api/cards/:id          # Buscar card por ID
POST   /api/cards              # Criar novo card
PUT    /api/cards/:id          # Atualizar card
DELETE /api/cards/:id          # Deletar card
POST   /api/cards/reorder      # Reordenar cards
GET    /api/cards/size/:size   # Buscar por tamanho

```
## Foto Projeto
<img width="1903" height="951" alt="image" src="https://github.com/user-attachments/assets/6f13a8a4-7426-4cd2-90d3-a904861ff28b" />

# 🎯 Dashboard Cards API

API REST para gerenciamento de cards com funcionalidades de drag & drop, construída com Express.js e SQLite.

## 📋 Índice

- [Tecnologias](#tecnologias)
- [Instalação](#instalação)
- [Uso](#uso)
- [Endpoints da API](#endpoints-da-api)
- [Exemplos de Requisições](#exemplos-de-requisições)
- [Estrutura do Projeto](#estrutura-do-projeto)

## 🛠 Tecnologias

- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **SQLite3** - Banco de dados

## 📦 Instalação

1. **Clone o repositório** (se ainda não fez):
```bash
git clone <seu-repositorio>
cd Dashboard-com-Drag-Drop/server
```

2. **Instale as dependências**:
```bash
npm install
```

3. **Inicialize o banco de dados** (opcional - será feito automaticamente):
```bash
npm run init-db
```

## 🚀 Uso

### Modo Desenvolvimento (com hot reload)
```bash
npm run dev
```

### Modo Produção
```bash
npm start
```

O servidor estará rodando em: **http://localhost:3000**

## 📡 Endpoints da API

### Base URL
```
http://localhost:3000
```

## 📝 Exemplos de Requisições

### 1. Listar todos os cards
```http
GET http://localhost:3000/cards
```

**Resposta:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Tarefa 1",
      "content": "Implementar autenticação",
      "position": 1,
      "size": "small",
      "created_at": "2024-01-01 10:00:00",
      "updated_at": "2024-01-01 10:00:00"
    }
  ],
  "count": 1
}
```

### 2. Criar um novo card
```http
POST http://localhost:3000/cards
Content-Type: application/json

{
  "title": "Nova Tarefa",
  "content": "Descrição da tarefa",
  "size": "medium"
}
```

**Resposta:**
```json
{
  "success": true,
  "message": "Card criado com sucesso",
  "data": {
    "id": 6,
    "title": "Nova Tarefa",
    "content": "Descrição da tarefa",
    "position": 6,
    "size": "medium",
    "created_at": "2024-01-01 11:00:00",
    "updated_at": "2024-01-01 11:00:00"
  }
}
```

### 3. Atualizar um card
```http
PUT http://localhost:3000/cards/1
Content-Type: application/json

{
  "title": "Tarefa Atualizada",
  "size": "large",
  "position": 3
}
```

**Resposta:**
```json
{
  "success": true,
  "message": "Card atualizado com sucesso",
  "data": {
    "id": 1,
    "title": "Tarefa Atualizada",
    "content": "Implementar autenticação",
    "position": 3,
    "size": "large",
    "created_at": "2024-01-01 10:00:00",
    "updated_at": "2024-01-01 11:30:00"
  }
}
```

### 4. Deletar um card
```http
DELETE http://localhost:3000/cards/1
```

**Resposta:**
```json
{
  "success": true,
  "message": "Card deletado com sucesso"
}
```

### 5. Reordenar cards (drag & drop)
```http
POST http://localhost:3000/cards/reorder
Content-Type: application/json

{
  "cards": [
    { "id": 1, "position": 3 },
    { "id": 2, "position": 1 },
    { "id": 3, "position": 2 }
  ]
}
```

**Resposta:**
```json
{
  "success": true,
  "message": "Cards reordenados com sucesso"
}
```

### 6. Buscar cards por tamanho
```http
GET http://localhost:3000/cards/size/large
```

## 📁 Estrutura do Projeto

```
server/
├── src/
│   ├── config/
│   │   ├── database.js      # Configuração do banco de dados
│   │   └── initDb.js        # Inicialização do banco
│   ├── controllers/
│   │   └── cardController.js # Lógica dos endpoints
│   ├── models/
│   │   └── Card.js          # Modelo de dados
│   ├── routes/
│   │   └── cards.js         # Definição das rotas
│   └── index.js             # Servidor Express
├── database_schema.sql      # Schema do banco de dados
├── package.json             # Dependências do projeto
└── README.md               # Documentação
```

## 🧪 Testando a API

### Usando cURL:

```bash
# Listar cards
curl http://localhost:3000/cards

# Criar card
curl -X POST http://localhost:3000/cards \
  -H "Content-Type: application/json" \
  -d '{"title":"Teste","content":"Conteúdo teste","size":"medium"}'

# Atualizar card
curl -X PUT http://localhost:3000/cards/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Atualizado","size":"large"}'

# Deletar card
curl -X DELETE http://localhost:3000/cards/1
```


## 🔒 Validações

A API implementa as seguintes validações:

- ✅ Título é obrigatório ao criar card
- ✅ Size deve ser: `small`, `medium` ou `large`
- ✅ ID deve existir ao atualizar/deletar
- ✅ Pelo menos um campo ao atualizar
- ✅ Array válido ao reordenar cards


## 📄 Licença

ISC

## 👨‍💻 Autor

Desenvolvido por Taylor Vargas Teixeira

---

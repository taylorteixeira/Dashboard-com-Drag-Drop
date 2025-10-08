-- ============================================
-- Schema do Banco de Dados - Dashboard Cards
-- ============================================

-- Criação da tabela principal de cards
CREATE TABLE IF NOT EXISTS cards (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title VARCHAR(255) NOT NULL,
    content TEXT,
    position INTEGER NOT NULL DEFAULT 0,
    size VARCHAR(20) NOT NULL DEFAULT 'medium',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    
    -- Validação do campo size
    CHECK (size IN ('small', 'medium', 'large'))
);

-- Índices para melhorar performance
CREATE INDEX IF NOT EXISTS idx_cards_position ON cards(position);
CREATE INDEX IF NOT EXISTS idx_cards_size ON cards(size);
CREATE INDEX IF NOT EXISTS idx_cards_created_at ON cards(created_at);

-- Trigger para atualizar automaticamente o campo updated_at
CREATE TRIGGER IF NOT EXISTS update_cards_timestamp 
AFTER UPDATE ON cards
FOR EACH ROW
BEGIN
    UPDATE cards SET updated_at = CURRENT_TIMESTAMP WHERE id = NEW.id;
END;

-- ============================================
-- Dados de exemplo (opcional)
-- ============================================

-- Inserir alguns cards de exemplo
INSERT INTO cards (title, content, position, size) VALUES
    ('Tarefa 1', 'Implementar autenticação', 1, 'small'),
    ('Tarefa 2', 'Criar dashboard principal', 2, 'medium'),
    ('Tarefa 3', 'Desenvolver API REST completa com todos os endpoints necessários', 3, 'large'),
    ('Tarefa 4', 'Testes unitários', 4, 'medium'),
    ('Tarefa 5', 'Deploy em produção', 5, 'small');

-- ============================================
-- Consultas úteis
-- ============================================

-- Selecionar todos os cards ordenados por posição
-- SELECT * FROM cards ORDER BY position;

-- Contar cards por tamanho
-- SELECT size, COUNT(*) as count FROM cards GROUP BY size;

-- Buscar cards criados hoje
-- SELECT * FROM cards WHERE DATE(created_at) = DATE('now');

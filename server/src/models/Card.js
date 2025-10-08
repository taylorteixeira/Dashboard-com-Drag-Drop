const { runQuery, getAllQuery, getQuery } = require('../config/database');

class Card {
    static async findAll() {
        try {
            const sql = 'SELECT * FROM cards ORDER BY position ASC';
            const cards = await getAllQuery(sql);
            return cards;
        } catch (error) {
            console.error('Erro ao buscar cards:', error);
            throw error;
        }
    }

    static async findById(id) {
        try {
            const sql = 'SELECT * FROM cards WHERE id = ?';
            const card = await getQuery(sql, [id]);
            return card;
        } catch (error) {
            console.error('Erro ao buscar card por ID:', error);
            throw error;
        }
    }

    static async create(cardData) {
        try {
            const { title, content, position, size, location } = cardData;
            
            // Validar tamanho
            const validSizes = ['small', 'medium', 'large'];
            const cardSize = size || 'medium';
            
            if (!validSizes.includes(cardSize)) {
                throw new Error('Tamanho inválido. Use: small, medium ou large');
            }

            // Validar location
            const validLocations = ['dashboard', 'carousel'];
            const cardLocation = location || 'dashboard';
            
            if (!validLocations.includes(cardLocation)) {
                throw new Error('Location inválido. Use: dashboard ou carousel');
            }

            // Se position não for fornecida, buscar a próxima disponível
            let cardPosition = position;
            if (cardPosition === undefined || cardPosition === null) {
                const maxPositionRow = await getQuery(
                    'SELECT MAX(position) as maxPosition FROM cards'
                );
                cardPosition = (maxPositionRow?.maxPosition || 0) + 1;
            }

            const sql = `
                INSERT INTO cards (title, content, position, size, location)
                VALUES (?, ?, ?, ?, ?)
            `;
            
            const result = await runQuery(sql, [
                title,
                content || '',
                cardPosition,
                cardSize,
                cardLocation
            ]);

            // Buscar o card criado
            return await Card.findById(result.id);
        } catch (error) {
            console.error('Erro ao criar card:', error);
            throw error;
        }
    }

    static async update(id, cardData) {
        try {
            const { title, content, position, size, location } = cardData;
            
            const existingCard = await Card.findById(id);
            if (!existingCard) {
                throw new Error('Card não encontrado');
            }

            if (size) {
                const validSizes = ['small', 'medium', 'large'];
                if (!validSizes.includes(size)) {
                    throw new Error('Tamanho inválido. Use: small, medium ou large');
                }
            }

            if (location) {
                const validLocations = ['dashboard', 'carousel'];
                if (!validLocations.includes(location)) {
                    throw new Error('Location inválido. Use: dashboard ou carousel');
                }
            }

            const updates = [];
            const params = [];

            if (title !== undefined) {
                updates.push('title = ?');
                params.push(title);
            }
            if (content !== undefined) {
                updates.push('content = ?');
                params.push(content);
            }
            if (position !== undefined) {
                updates.push('position = ?');
                params.push(position);
            }
            if (size !== undefined) {
                updates.push('size = ?');
                params.push(size);
            }
            if (location !== undefined) {
                updates.push('location = ?');
                params.push(location);
            }

            if (updates.length === 0) {
                return existingCard; 
            }

            params.push(id);
            const sql = `UPDATE cards SET ${updates.join(', ')} WHERE id = ?`;
            
            await runQuery(sql, params);

            return await Card.findById(id);
        } catch (error) {
            console.error('Erro ao atualizar card:', error);
            throw error;
        }
    }

    static async delete(id) {
        try {
            const existingCard = await Card.findById(id);
            if (!existingCard) {
                throw new Error('Card não encontrado');
            }

            const sql = 'DELETE FROM cards WHERE id = ?';
            await runQuery(sql, [id]);

            return { success: true, message: 'Card deletado com sucesso' };
        } catch (error) {
            console.error('Erro ao deletar card:', error);
            throw error;
        }
    }

    static async reorder(cardUpdates) {
        try {
            for (const update of cardUpdates) {
                await runQuery(
                    'UPDATE cards SET position = ? WHERE id = ?',
                    [update.position, update.id]
                );
            }

            return { success: true, message: 'Cards reordenados com sucesso' };
        } catch (error) {
            console.error('Erro ao reordenar cards:', error);
            throw error;
        }
    }

    static async findBySize(size) {
        try {
            const validSizes = ['small', 'medium', 'large'];
            if (!validSizes.includes(size)) {
                throw new Error('Tamanho inválido. Use: small, medium ou large');
            }

            const sql = 'SELECT * FROM cards WHERE size = ? ORDER BY position ASC';
            const cards = await getAllQuery(sql, [size]);
            return cards;
        } catch (error) {
            console.error('Erro ao buscar cards por tamanho:', error);
            throw error;
        }
    }
}

module.exports = Card;

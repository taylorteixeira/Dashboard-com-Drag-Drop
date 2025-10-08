const Card = require('../models/Card');

const getAllCards = async (req, res) => {
    try {
        const cards = await Card.findAll();
        res.json({
            success: true,
            data: cards,
            count: cards.length
        });
    } catch (error) {
        console.error('Erro ao buscar cards:', error);
        res.status(500).json({
            success: false,
            message: 'Erro ao buscar cards',
            error: error.message
        });
    }
};

const getCardById = async (req, res) => {
    try {
        const { id } = req.params;
        const card = await Card.findById(id);
        
        if (!card) {
            return res.status(404).json({
                success: false,
                message: 'Card não encontrado'
            });
        }

        res.json({
            success: true,
            data: card
        });
    } catch (error) {
        console.error('Erro ao buscar card:', error);
        res.status(500).json({
            success: false,
            message: 'Erro ao buscar card',
            error: error.message
        });
    }
};

const createCard = async (req, res) => {
    try {
        const { title, content, position, size, location } = req.body;

        // Validação básica
        if (!title || title.trim() === '') {
            return res.status(400).json({
                success: false,
                message: 'O título do card é obrigatório'
            });
        }

        const cardData = {
            title: title.trim(),
            content: content || '',
            position,
            size: size || 'medium',
            location: location || 'dashboard'
        };

        const newCard = await Card.create(cardData);

        res.status(201).json({
            success: true,
            message: 'Card criado com sucesso',
            data: newCard
        });
    } catch (error) {
        console.error('Erro ao criar card:', error);
        res.status(500).json({
            success: false,
            message: 'Erro ao criar card',
            error: error.message
        });
    }
};

const updateCard = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, content, position, size, location } = req.body;

        // Validação: pelo menos um campo deve ser fornecido
        if (title === undefined && content === undefined && 
            position === undefined && size === undefined && location === undefined) {
            return res.status(400).json({
                success: false,
                message: 'Nenhum campo para atualizar foi fornecido'
            });
        }

        const cardData = {};
        if (title !== undefined) cardData.title = title;
        if (content !== undefined) cardData.content = content;
        if (position !== undefined) cardData.position = position;
        if (size !== undefined) cardData.size = size;
        if (location !== undefined) cardData.location = location;

        const updatedCard = await Card.update(id, cardData);

        res.json({
            success: true,
            message: 'Card atualizado com sucesso',
            data: updatedCard
        });
    } catch (error) {
        console.error('Erro ao atualizar card:', error);
        
        if (error.message === 'Card não encontrado') {
            return res.status(404).json({
                success: false,
                message: error.message
            });
        }

        res.status(500).json({
            success: false,
            message: 'Erro ao atualizar card',
            error: error.message
        });
    }
};

const deleteCard = async (req, res) => {
    try {
        const { id } = req.params;
        await Card.delete(id);

        res.json({
            success: true,
            message: 'Card deletado com sucesso'
        });
    } catch (error) {
        console.error('Erro ao deletar card:', error);
        
        if (error.message === 'Card não encontrado') {
            return res.status(404).json({
                success: false,
                message: error.message
            });
        }

        res.status(500).json({
            success: false,
            message: 'Erro ao deletar card',
            error: error.message
        });
    }
};

const reorderCards = async (req, res) => {
    try {
        const { cards } = req.body;

        // Validação
        if (!Array.isArray(cards) || cards.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'É necessário fornecer um array de cards com id e position'
            });
        }

        // Validar estrutura de cada card
        for (const card of cards) {
            if (!card.id || card.position === undefined) {
                return res.status(400).json({
                    success: false,
                    message: 'Cada card deve ter id e position'
                });
            }
        }

        await Card.reorder(cards);

        res.json({
            success: true,
            message: 'Cards reordenados com sucesso'
        });
    } catch (error) {
        console.error('Erro ao reordenar cards:', error);
        res.status(500).json({
            success: false,
            message: 'Erro ao reordenar cards',
            error: error.message
        });
    }
};

const getCardsBySize = async (req, res) => {
    try {
        const { size } = req.params;
        const cards = await Card.findBySize(size);

        res.json({
            success: true,
            data: cards,
            count: cards.length
        });
    } catch (error) {
        console.error('Erro ao buscar cards por tamanho:', error);
        res.status(400).json({
            success: false,
            message: 'Erro ao buscar cards por tamanho',
            error: error.message
        });
    }
};

module.exports = {
    getAllCards,
    getCardById,
    createCard,
    updateCard,
    deleteCard,
    reorderCards,
    getCardsBySize
};

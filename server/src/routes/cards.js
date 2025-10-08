const express = require('express');
const router = express.Router();
const {
    getAllCards,
    getCardById,
    createCard,
    updateCard,
    deleteCard,
    reorderCards,
    getCardsBySize
} = require('../controllers/cardController');

// Rotas principais da API
router.get('/', getAllCards);        

router.get('/:id', getCardById);      

router.post('/', createCard);          

router.put('/:id', updateCard);        

router.delete('/:id', deleteCard);         

// Rotas adicionais
router.get('/size/:size', getCardsBySize); 

module.exports = router;

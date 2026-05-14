const express = require('express');
const {
    getArticles,
    getArticleByName,
    createArticle,
    updateArticle,
    deleteArticle,
    toggleArticleStatus
} = require('../controllers/articleController');

const router = express.Router();

router.route('/')
    .get(getArticles)
    .post(createArticle);

router.route('/:id')
    .put(updateArticle)
    .delete(deleteArticle);

router.get('/slug/:name', getArticleByName);     
router.patch('/:id/toggle', toggleArticleStatus);  

module.exports = router;
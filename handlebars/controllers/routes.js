const router = require('express').Router();

router.get('/', (req, res) => res.render('homepage'));
router.get('/weddings', (req, res) => res.render('weddings'));
router.get('/funerals', (req, res) => res.render('funerals'));
router.get('/other-services', (req, res) => res.render('other'));

module.exports = router;
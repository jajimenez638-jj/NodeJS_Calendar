// hots + /api/auth

const { Router } = require('express');
const router = Router();
const { check } = require('express-validator');

const { login, register, renewToken } = require('../controllers/auth');
const { validarCampos } = require('../middlewares/fields-validator');
const { validarJWT } = require('../middlewares/jwt-validator');

router.post('/', [
    check('email', 'El email es obligatorio').isEmail(),
    check('password', 'El password es obligatorio').isLength({ min: 6 }),
    validarCampos
], login);

router.post('/register', [
    check('name', 'El nombre es obligatorio').not().isEmpty(),
    check('email', 'El email es obligatorio').isEmail(),
    check('password', 'El password es obligatorio').isLength({ min: 6 }),
    validarCampos
], register);

router.get('/renew', validarJWT, renewToken);

module.exports = router;
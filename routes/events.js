// hots + /api/events

const { Router } = require("express");
const router = Router();

const { getEvents, createEvent, updateEvent, deleteEvent } = require("../controllers/events");
const { validarJWT } = require("../middlewares/jwt-validator");
const { check } = require("express-validator");
const { validarCampos } = require("../middlewares/fields-validator");
const { isDate } = require("../helpers/isDate");

router.use(validarJWT);
router.post('/', [
    check('title', 'El titulo es obligatorio').not().isEmpty(),
    check('start', 'Fecha de inicio es obligatorio').custom(isDate),
    check('end', 'Fecha de finalización es obligatorio').custom(isDate),
    validarCampos
], createEvent);
router.get('/', getEvents);
router.put('/:id', updateEvent);
router.delete('/:id', deleteEvent);

module.exports = router;
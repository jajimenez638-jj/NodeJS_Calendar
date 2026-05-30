const { response } = require("express");
const Evento = require("../models/Evento");

const getEvents = async (req, res = response) => {
    const events = await Evento.find().populate('user', 'name');
    return res.json({
        ok: true,
        events
    });
}

const createEvent = async (req, res = response) => {
    const evento = new Evento(req.body);

    try {
        evento.user = req.uid;

        const eventoSave = await evento.save();

        return res.status(201).json({
            ok: true,
            evento: eventoSave
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            ok: false,
            msg: "Hable con el admin"
        })
    }
}

const updateEvent = async (req, res = response) => {
    const eventId = req.params.id;
    const uid = req.uid;

    try {
        const event = await Evento.findById(eventId);

        if (!event) {
            return res.status(404).json({
                ok: false,
                msg: "Evento no existe por ese ID"
            });
        }

        if (event.user.toString() !== uid) {
            return res.status(401).json({
                ok: false,
                msg: "No tiene privilegio de editar este evento"
            });
        }

        const nuevoEvento = {
            ...req.body,
            user: uid
        }

        const eventoActulalizado = await Evento.findByIdAndUpdate(eventId, nuevoEvento, { new: true });

        return res.json({
            ok: true,
            event: eventoActulalizado
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            ok: false,
            msg: "Hable con el admin"
        })
    }
}

const deleteEvent = async (req, res = response) => {
    const eventId = req.params.id;
    const uid = req.uid;

    try {
        const event = await Evento.findById(eventId);

        if (!event) {
            return res.status(404).json({
                ok: false,
                msg: "Evento no existe por ese ID"
            });
        }

        if (event.user.toString() !== uid) {
            return res.status(401).json({
                ok: false,
                msg: "No tiene privilegio de eliminar este evento"
            });
        }

        await Evento.findByIdAndDelete(eventId);

        return res.json({ ok: true });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            ok: false,
            msg: "Hable con el admin"
        })
    }
}

module.exports = {
    getEvents,
    createEvent,
    updateEvent,
    deleteEvent
}
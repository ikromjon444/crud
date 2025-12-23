const { Lang } = require('../models');

exports.createLang = async (req, res) => {
    try {
        const { name } = req.body;
        if (!name) return res.status(400).send({ message: "name is required" });

        const lang = await Lang.create({ name });
        res.status(201).send({
            message: "Lang successfully created",
            data: lang
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getLangs = async (req, res) => {
    try {
        const langs = await Lang.findAll();
        res.status(200).send({
            message: "Langs fetched successfully",
            data: langs
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getLangById = async (req, res) => {
    try {
        const lang = await Lang.findByPk(req.params.id);
        if (!lang) return res.status(404).send({ message: "Lang not found" });

        res.status(200).send({
            message: "Lang fetched successfully",
            data: lang
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.updateLang = async (req, res) => {
    try {
        const lang = await Lang.findByPk(req.params.id);
        if (!lang) return res.status(404).send({ message: "Lang not found" });

        await lang.update(req.body);
        res.status(200).send({
            message: "Lang successfully updated",
            data: lang
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.deleteLang = async (req, res) => {
    try {
        const lang = await Lang.findByPk(req.params.id);
        if (!lang) return res.status(404).send({ message: "Lang not found" });

        await lang.destroy();
        res.status(200).send({
            message: "Lang successfully deleted",
            data: lang
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

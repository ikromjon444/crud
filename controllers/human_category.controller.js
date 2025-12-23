const { HumanCategory } = require('../models');

exports.createHumanCategory = async (req, res) => {
    try {
        const { name, start_age, finish_age, gender } = req.body;
        if (!name || start_age === undefined || finish_age === undefined || !gender) {
            return res.status(400).send({ message: "All fields are required" });
        }

        const category = await HumanCategory.create({ name, start_age, finish_age, gender });
        res.status(201).send({
            message: "HumanCategory successfully created",
            data: category
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getHumanCategories = async (req, res) => {
    try {
        const categories = await HumanCategory.findAll();
        res.status(200).send({
            message: "HumanCategories fetched successfully",
            data: categories
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getHumanCategoryById = async (req, res) => {
    try {
        const category = await HumanCategory.findByPk(req.params.id);
        if (!category) return res.status(404).send({ message: "HumanCategory not found" });

        res.status(200).send({
            message: "HumanCategory fetched successfully",
            data: category
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.updateHumanCategory = async (req, res) => {
    try {
        const category = await HumanCategory.findByPk(req.params.id);
        if (!category) return res.status(404).send({ message: "HumanCategory not found" });

        await category.update(req.body);
        res.status(200).send({
            message: "HumanCategory successfully updated",
            data: category
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.deleteHumanCategory = async (req, res) => {
    try {
        const category = await HumanCategory.findByPk(req.params.id);
        if (!category) return res.status(404).send({ message: "HumanCategory not found" });

        await category.destroy();
        res.status(200).send({
            message: "HumanCategory successfully deleted",
            data: category
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

const unuController = {}

import unuModel from "../models/unu.js"
import {v2 as cloudonary} from "cloudinary"

unuController.get = async (req, res) => {
    try {
        const a = await unuModel.find()
        return res.status(200).json(a)
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal Server Error"})
    }
}

unuController.insert = async (req, res) => {
    try {
        const {name} = req.body

        const newUNU = new unuModel({
            name,
            image: req.file.path,
            public_id: req.file.filename
        })
        await newUNU.save()
        return res.status(200).json({message: "Insertado"})
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal Server Error"})
    }
}

unuController.update = async (req, res) => {
    try {
        const {name} = req.body
        const UNUFound = await unuModel.findById(req.params.id)
        const updatedData = {name}

        if(req.file){
            await cloudonary.uploader.destroy(UNUFound.public_id)
            updatedData.image = req.file.path
            updatedData.public_id = req.file.filename
        }

        await unuModel.findByIdAndUpdate(req.params.id, updatedData, {new: true})
        return res.status(200).json({message: "Actualizado"})
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal Server Error"})
    }
}

unuController.delete = async (req, res) => {
    try {
        const UNUFound = await unuModel.findById(req.params.id)
        await cloudonary.uploader.destroy(UNUFound.public_id)

        const borrado = await unuModel.findByIdAndDelete(req.params.id)
        return res.status(200).json({message: "Eliminado"})
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal Server Error"})
    }
}

export default unuController
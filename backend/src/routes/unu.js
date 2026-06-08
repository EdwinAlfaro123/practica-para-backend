import express from "express"
import unuController from "../controller/unuController.js"
import uploader from "../utils/cloudinaryConfig.js"

const router = express.Router()

router.route("/")
.get(unuController.get)
.post(uploader.single("image"), unuController.insert)

router.route("/:id")
.put(uploader.single("image"), unuController.update)
.delete(unuController.delete)

export default router
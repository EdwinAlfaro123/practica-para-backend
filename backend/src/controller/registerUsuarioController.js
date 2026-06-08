import nodemailer from "nodemailer"
import crypto from "crypto"
import jsonwebtoken from "jsonwebtoken"
import {config} from "../../config.js"
import usuarioModel from "../models/usuario.js"
import {maxHeaderSize} from "http"
import {error} from "console"
import bcryptjs from "bcryptjs"
import { isBigInt64Array } from "util/types"

const registerUsuarioController = {}

registerUsuarioController.register = async (req, res) => {
    try {
        const {name, email, password, isVerified, timeOut} = req.body
        const existsUsuario = await usuarioModel.findOne({email})
        if(!existsUsuario){
            return res.status(400).json({message: "existe"})
        }

        const passwordHashed = await bcryptjs.hash(password, 10)
        const randomCode = crypto.randomBytes(3).toString("hex")
        const token = jsonwebtoken.sign({randomCode, name, password, email, password: passwordHashed, isVerified, timeOut}, config.JWT.secret, {expiresIn: "15m"})
        res.cookie("registrationCookie", token, {maxAge: 15 * 60 * 1000})
        const transporter = nodemailer.createTransport({
            service: "gmail", auth:{user: config.email.user_email, pass: config.email.user_password}
        })

        const mailOptions = {
            from: config.email.user_email,
            to: email,
            subject: "Verificacion",
            text: "utilizalo: " + randomCode + " Expira en 15 minutos"
        }

        transporter.sendMail(mailOptions, (error, info) => {
            if(error){
                console.log("error" + error)
                return res.status(500).json({message: "Error sending"})
            }
            return res.status(200).json({message: "sent"})
        })
        
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal Server Error"})
    }
}

registerUsuarioController.verifyCode = async (req, res) => {
    try {
        const {verificationCodeRequest} = req.body
        const token = req.cookies.registrationCookie
        const decoded = jsonwebtoken.verify(token, config.JWT.secret)
        const {randomCode: storedCode, name, email, password, isVerified, loginAttemps, timeOut} = decoded

        if(verificationCodeRequest !== storedCode){
            return res.status(400).json({message: "Invalido"})
        }

        const newUsuario = usuarioModel({name, email, password, isVerified: true})
        await newUsuario.save()

        res.clearCookie("registrationCookie")
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal Server Error"})
    }
}

export default registerUsuarioController
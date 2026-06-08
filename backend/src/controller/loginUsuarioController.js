import jsonwebtoken from "jsonwebtoken"
import bcryptjs from "bcryptjs"
import { config } from "../../config.js"
import {json} from "express"
import usuarioModel from "../models/usuario.js"

const loginUsuarioController = {}

loginUsuarioController.login = async (req, res) => {
    try {
        const {email, password} = req.body
        const UsuarioFound = await usuarioModel.findOne({email})
        if(!UsuarioFound){
            return res.status(400).json({message: "Not found"})
        }

        if(UsuarioFound.timeOut && UsuarioFound.timeOut > Date.now()){
            return res.status(403).json({message: "Bloqueado"})
        }

        const isMatch = await bcryptjs.compare(password, UsuarioFound.password)

        if(!isMatch){
            UsuarioFound.loginAttemps = (UsuarioFound.loginAttemps || 0 ) + 1
            if(UsuarioFound.loginAttemps >= 5){
                UsuarioFound.timeOut = Date.now() + 5 * 60 * 1000
                UsuarioFound.loginAttemps = 0
                await UsuarioFound.save()
                return res.status(400).json({message: "Blocked"})
            }
            await UsuarioFound.save()
            return res.status(401).json({message: "incorrecto"})
        }

        UsuarioFound.loginAttemps = 0
        UsuarioFound.timeOut = null
        const token = jsonwebtoken.sign(
            {id: UsuarioFound._id, userType: "usuario"},
            config.JWT.secret,
            {expiresIn: "30d"}
        )
        res.cookie("authCookie", token)
        return res.status(200).json({message: "exito"})
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal Server Error"})
    }
}

export default loginUsuarioController
import {Schema, model} from "mongoose"

const usuarioSchema = new Schema({
    name: {type: String},
    email: {type: String},
    password: {type: String},
    isVerified: {type: Boolean},
    loginAttemps: {type: Number},
    timeOut: {type: Date}
},{
    timestamps: true,
    strict: false
})

export default model("usuario", usuarioSchema)
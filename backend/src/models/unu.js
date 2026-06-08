import {Schema, model} from "mongoose"

const unuSchema = new Schema({
    name: {type: String},
    image: {type: String},
    public_id: {type: String}
},{
    timestamps: true,
    strict: false
})

export default model("UNU", unuSchema)
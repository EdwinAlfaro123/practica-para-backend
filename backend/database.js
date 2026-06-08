import mongoose  from "mongoose";

mongoose.connect(process.env.MONGO_URI)

const connection = mongoose.connection

connection.on("open", () => {
    console.log("Conectado")
})

connection.on("disconnected", () => {
    console.log("Desonectado")
})

connection.on("error", (error) => {
    console.log("Error" + error)
})
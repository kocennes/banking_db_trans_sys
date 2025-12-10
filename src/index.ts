import "reflect-metadata"
import app from "./app"
import { AppDataSource } from "./data-source"

const PORT = 3000 // TODO: env'den al

AppDataSource.initialize()
    .then(() => {
        console.log("veritabani baglantisi basarili!")

        app.listen(PORT, () => {
            console.log(`server ${PORT} portunda calisiyor`)
            console.log("http://localhost:" + PORT)
        })
    })
    .catch((err) => {
        console.log("veritabani hatasi:", err)
    })

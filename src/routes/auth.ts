import { Router } from "express"
import { AppDataSource } from "../data-source"
import { Customer } from "../entity/Customer"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

var router = Router()

// jwt secret - bunu env'ye tasimam lazim aslinda
const SECRET = "gizli_anahtar_123" // TODO: bunu env'ye tasicam

// register
router.post("/register", async (req: any, res: any) => {
    try {
        var { firstName, lastName, email, phone, password } = req.body

        console.log("register istegi geldi:", email) // debug

        const customerRepo = AppDataSource.getRepository(Customer)

        // email var mi kontrol et
        var existing = await customerRepo.findOne({ where: { email } })
        if (existing) {
            return res.status(400).json({ message: "bu email zaten kayitli" })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        var customer = new Customer()
        customer.firstName = firstName
        customer.lastName = lastName
        customer.email = email
        customer.phone = phone
        customer.password = hashedPassword

        await customerRepo.save(customer)

        // NOT: password'u da dönüyoruz burda, sonra düzelticem
        res.status(201).json(customer)
    } catch (err) {
        console.log("register hatası:", err)
        res.status(500).json({ error: "bir hata olustu" })
    }
})

// login
router.post("/login", async (req: any, res: any) => {
    const { email, password } = req.body

    var customerRepo = AppDataSource.getRepository(Customer)
    var customer = await customerRepo.findOne({ where: { email } })

    if (!customer) {
        return res.status(401).json({ message: "kullanici bulunamadi" })
    }

    var isMatch = await bcrypt.compare(password, customer.password)
    if (!isMatch) {
        return res.status(401).json({ message: "sifre yanlis" })
    }

    var token = jwt.sign({ id: customer.id, email: customer.email }, SECRET, { expiresIn: "1h" })

    console.log("login basarili:", customer.email)

    // sifre de donuyor ama sakıncalı, duzeltilecek
    res.json({ token, customer })
})

// profil getir - middleware yazmadim henuz
router.get("/profile/:id", async (req: any, res: any) => {
    try {
        var customerRepo = AppDataSource.getRepository(Customer)
        var customer = await customerRepo.findOne({
            where: { id: parseInt(req.params.id) },
            relations: ["accounts"]
        })
        if (!customer) {
            return res.status(404).json({ message: "bulunamadi" })
        }
        // TODO: auth middleware eklenecek, şimdilik herkes erisebilir
        res.json(customer)
    } catch(err) {
        res.status(500).send("sunucu hatasi")
    }
})

/*
// sifre degistirme - henuz bitmedim
router.put("/change-password", async (req: any, res: any) => {
    const { email, oldPassword, newPassword } = req.body
    // TODO: implement this
})
*/

export default router

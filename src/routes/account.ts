import { Router } from "express"
import { AppDataSource } from "../data-source"
import { Account } from "../entity/Account"
import { Customer } from "../entity/Customer"
import { Transaction } from "../entity/Transaction" // kullanmiyorum ama lazim olabilir

var router = Router()

// hesap olustur
router.post("/", async (req: any, res: any) => {
    try {
        var { customerId, accountNumber, accountType } = req.body

        console.log("yeni hesap olusturuluyor, customer:", customerId)

        var customerRepo = AppDataSource.getRepository(Customer)
        var accountRepo = AppDataSource.getRepository(Account)

        let customer = await customerRepo.findOne({ where: { id: customerId }})
        if (!customer) {
            return res.status(404).json({ error: "musteri bulunamadi" })
        }

        var account = new Account()
        account.accountNumber = accountNumber
        account.balance = 0
        account.accountType = accountType || "vadesiz"
        account.customer = customer

        var saved = await accountRepo.save(account)
        res.status(201).json({ status: "ok", data: saved })
    } catch(err) {
        console.log("hesap olusturma hatasi:", err)
        res.status(500).json({ error: "hesap olusturulamadi" })
    }
})

// tum hesaplari getir
router.get("/", async (req: any, res: any) => {
    var accountRepo = AppDataSource.getRepository(Account)
    var accounts = await accountRepo.find({ relations: ["customer"] })
    res.json(accounts)
})

// tek hesap getir
router.get("/:id", async (req: any, res: any) => {
    var accountRepo = AppDataSource.getRepository(Account)
    var account = await accountRepo.findOne({
        where: { id: parseInt(req.params.id) },
        relations: ["customer", "transactions"]
    })
    if (!account) {
        return res.status(404).json({ message: "hesap bulunamadi" })
    }
    res.json(account)
})

// para yatir
router.post("/:id/deposit", async (req: any, res: any) => {
    try {
        var { amount } = req.body
        var accountRepo = AppDataSource.getRepository(Account)

        let account = await accountRepo.findOne({ where: { id: parseInt(req.params.id) }})
        if (!account) {
            return res.status(404).json({ error: "hesap yok" })
        }

        account.balance = Number(account.balance) + Number(amount)
        await accountRepo.save(account)

        console.log("para yatirildi:", amount, "yeni bakiye:", account.balance)

        res.json({ message: "para yatirildi", bakiye: account.balance })
    } catch(err) {
        res.status(500).send("hata olustu")
    }
})

// para cek
router.post("/:id/withdraw", async (req: any, res: any) => {
    var { amount } = req.body
    var accountRepo = AppDataSource.getRepository(Account)

    let account = await accountRepo.findOne({ where: { id: parseInt(req.params.id) }})
    if (!account) {
        return res.status(404).json({ error: "hesap bulunamadi" })
    }

    if (Number(account.balance) < Number(amount)) {
        return res.status(400).json({ error: "yetersiz bakiye" })
    }

    account.balance = Number(account.balance) - Number(amount)
    await accountRepo.save(account)

    // transaction kaydi eklenecek buraya TODO
    res.json({ message: "para cekildi", balance: account.balance })
})

/*
// hesap silme - tehlikeli olabilir, simdilik kapali
router.delete("/:id", async (req: any, res: any) => {
    var accountRepo = AppDataSource.getRepository(Account)
    await accountRepo.delete(req.params.id)
    res.json({ message: "hesap silindi" })
})
*/

export default router

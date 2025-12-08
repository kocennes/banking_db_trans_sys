import { Router } from "express"
import { AppDataSource } from "../data-source"
import { Account } from "../entity/Account"
import { Transaction } from "../entity/Transaction"

let router = Router()

// havale / transfer
router.post("/", async (req: any, res: any) => {
    var { fromAccountId, toAccountId, amount, description } = req.body

    console.log("transfer istegi:", fromAccountId, "->", toAccountId, "tutar:", amount)

    try {
        var accountRepo = AppDataSource.getRepository(Account)
        var transactionRepo = AppDataSource.getRepository(Transaction)

        var fromAccount = await accountRepo.findOne({ where: { id: fromAccountId }})
        var toAccount = await accountRepo.findOne({ where: { id: toAccountId }})

        if (!fromAccount || !toAccount) {
            return res.status(404).json({ error: "hesap bulunamadi" })
        }

        // bakiye kontrolu
        if (Number(fromAccount.balance) < Number(amount)) {
            return res.status(400).json({ error: "yetersiz bakiye",
                mevcut: fromAccount.balance, istenen: amount })
        }

        // parayi transfer et
        fromAccount.balance = Number(fromAccount.balance) - Number(amount)
        toAccount.balance = Number(toAccount.balance) + Number(amount)

        await accountRepo.save(fromAccount)
        await accountRepo.save(toAccount)

        // transaction kayitlari
        var t1 = new Transaction()
        t1.amount = -amount
        t1.type = "transferOut"
        t1.date = new Date()
        t1.description = description || "havale"
        t1.account = fromAccount

        var t2 = new Transaction()
        t2.amount = amount
        t2.type = "transferIn"
        t2.date = new Date()
        t2.description = description || "havale"
        t2.account = toAccount

        await transactionRepo.save(t1)
        await transactionRepo.save(t2)

        // TODO: burasi aslinda transaction (db transaction) icinde olmali
        // ama calisiyor simdilik

        console.log("transfer basarili")

        res.json({
            status: "basarili",
            from: { id: fromAccount.id, bakiye: fromAccount.balance },
            to: { id: toAccount.id, bakiye: toAccount.balance }
        })
    } catch(err) {
        console.log("TRANSFER HATASI:", err)
        res.status(500).json({ error: "transfer sirasinda hata olustu" })
    }
})

// transfer gecmisi
router.get("/history/:accountId", async (req: any, res: any) => {
    var transactionRepo = AppDataSource.getRepository(Transaction)
    var transactions = await transactionRepo.find({
        where: { account: { id: parseInt(req.params.accountId) } },
        order: { date: "DESC" }
    })
    res.json(transactions)
})

export default router

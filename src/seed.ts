import "reflect-metadata"
import { AppDataSource } from "./data-source"
import { Customer } from "./entity/Customer"
import { Account } from "./entity/Account"
import { Transaction } from "./entity/Transaction"
import bcrypt from "bcrypt"

async function seed() {
    await AppDataSource.initialize()
    console.log("seed basladi...")

    var customerRepo = AppDataSource.getRepository(Customer)
    var accountRepo = AppDataSource.getRepository(Account)
    var transactionRepo = AppDataSource.getRepository(Transaction)

    // musteriler
    var enes = new Customer()
    enes.firstName = "Enes"
    enes.lastName = "Yilmaz"
    enes.email = "enes@mail.com"
    enes.phone = "05551234567"
    enes.password = await bcrypt.hash("123456", 10)
    await customerRepo.save(enes)

    var ahmet = new Customer()
    ahmet.firstName = "Ahmet"
    ahmet.lastName = "Kaya"
    ahmet.email = "ahmet@mail.com"
    ahmet.phone = "05559876543"
    ahmet.password = await bcrypt.hash("admin123", 10)
    await customerRepo.save(ahmet)

    var zeynep = new Customer()
    zeynep.firstName = "Zeynep"
    zeynep.lastName = "Demir"
    zeynep.email = "zeynep@mail.com"
    zeynep.phone = "05553456789"
    zeynep.password = await bcrypt.hash("zeynep123", 10)
    await customerRepo.save(zeynep)

    console.log("musteriler eklendi")

    // hesaplar
    var h1 = new Account()
    h1.accountNumber = "TR100001"
    h1.balance = 1500
    h1.accountType = "vadesiz"
    h1.customer = enes
    await accountRepo.save(h1)

    var h2 = new Account()
    h2.accountNumber = "TR100002"
    h2.balance = 3200.50
    h2.accountType = "vadesiz"
    h2.customer = ahmet
    await accountRepo.save(h2)

    var h3 = new Account()
    h3.accountNumber = "TR100003"
    h3.balance = 750
    h3.accountType = "vadeli"
    h3.customer = zeynep
    await accountRepo.save(h3)

    var h4 = new Account()
    h4.accountNumber = "TR100004"
    h4.balance = 12400.75
    h4.accountType = "vadesiz"
    h4.customer = enes
    await accountRepo.save(h4)

    console.log("hesaplar eklendi")

    // birkac transaction
    var t1 = new Transaction()
    t1.amount = 500
    t1.type = "deposit"
    t1.date = new Date("2025-12-10")
    t1.description = "maas yatirma"
    t1.account = h1
    await transactionRepo.save(t1)

    var t2 = new Transaction()
    t2.amount = -200
    t2.type = "withdraw"
    t2.date = new Date("2025-12-12")
    t2.description = "ATM cekim"
    t2.account = h2
    await transactionRepo.save(t2)

    console.log("transaction'lar eklendi")
    console.log("seed tamamlandi!")

    await AppDataSource.destroy()
}

seed().catch(err => {
    console.log("seed hatasi:", err)
})

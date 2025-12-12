// bu test db olmadan calismaz, once docker-compose up yapmak lazim
// mock yazmadim, direkt db'ye baglanarak test ediyorum

import { AppDataSource } from "../data-source"
import { Account } from "../entity/Account"
import { Customer } from "../entity/Customer"

beforeAll(async () => {
    // db baglantisi
    await AppDataSource.initialize()
})

afterAll(async () => {
    await AppDataSource.destroy()
})

describe("Account islemleri", () => {

    test("hesap olusturulabilmeli", async () => {
        var customerRepo = AppDataSource.getRepository(Customer)
        var accountRepo = AppDataSource.getRepository(Account)

        // once musteri olustur
        var customer = new Customer()
        customer.firstName = "Test"
        customer.lastName = "User"
        customer.email = "test@test.com"
        customer.phone = "05550000000"
        customer.password = "test123" // hashlenmeddi ama test icin onemli degil
        await customerRepo.save(customer)

        var account = new Account()
        account.accountNumber = "TR999999"
        account.balance = 1000
        account.accountType = "vadesiz"
        account.customer = customer

        var saved = await accountRepo.save(account)

        expect(saved.id).toBeDefined()
        expect(saved.balance).toBe(1000)
    })

    test("bakiye guncellenmeli", async () => {
        var accountRepo = AppDataSource.getRepository(Account)
        var account = await accountRepo.findOne({ where: { accountNumber: "TR999999" }})

        account!.balance = 2000
        await accountRepo.save(account!)

        var updated = await accountRepo.findOne({ where: { accountNumber: "TR999999" }})
        expect(Number(updated!.balance)).toBe(2000)
    })

    // test("negatif bakiye olmamali", async () => {
    //     // bu testi yazmam lazim ama vakit kalmadi
    //     // bakiye 0'in altina dusmemeli
    // })

    // test("transfer islemi dogru calismali", () => {
    //     // TODO: transfer testini yaz
    // })
})

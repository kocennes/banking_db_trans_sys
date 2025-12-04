import "reflect-metadata"
import { DataSource } from "typeorm"
import { Customer } from "./entity/Customer"
import { Account } from "./entity/Account"
import { Transaction } from "./entity/Transaction"

// TODO: bunları .env'den almam lazım ama şimdilik böyle kalsın
export const AppDataSource = new DataSource({
    type: "postgres",
    host: "localhost",
    port: 5432,
    username: "postgres",
    password: "123456",
    database: "bankdb",
    synchronize: true, // production'da false yapılacak
    logging: true,
    entities: [Customer, Account, Transaction],
})

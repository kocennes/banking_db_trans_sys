import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm"
import { Account } from "./Account"

@Entity()
export class Transaction {
    @PrimaryGeneratedColumn()
    id: number

    @Column("decimal", { precision: 18, scale: 2 })
    amount: number

    @Column()
    type: string  // deposit, withdraw, transferIn, transferOut

    @Column()
    date: Date

    @Column({ nullable: true })
    description: string

    @ManyToOne(() => Account, account => account.transactions)
    account: Account
}

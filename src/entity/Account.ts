import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from "typeorm"
import { Customer } from "./Customer"
import { Transaction } from "./Transaction"

@Entity()
export class Account {
    @PrimaryGeneratedColumn()
    id: number

    @Column({ unique: true })
    accountNumber: string

    @Column("decimal", { precision: 18, scale: 2 })
    balance: number

    @Column()
    accountType: string  // vadesiz, vadeli vs.

    @ManyToOne(() => Customer, customer => customer.accounts)
    customer: Customer

    @OneToMany(() => Transaction, transaction => transaction.account)
    transactions: Transaction[]
}

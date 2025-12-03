import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm"
import { Account } from "./Account"

@Entity()
export class Customer {
    @PrimaryGeneratedColumn()
    id: number

    @Column()
    firstName: string

    @Column()
    lastName: string

    @Column()
    email: string

    @Column()
    phone: string

    @Column()
    password: string  // TODO: hash'lenmeli ama entity'de tutmak dogru mu bilmiyorum

    @OneToMany(() => Account, account => account.customer)
    accounts: Account[]
}

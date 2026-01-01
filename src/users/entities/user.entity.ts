import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity('users')
export class User {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: 'nvarchar', length: 100})
    firstName: string;

    @Column({ type: 'nvarchar', length: 100})
    lastName: string;

    @Column({ type: 'nvarchar', length: 255, unique: true})
    email: string;

    @Column({ type: 'bit', default: true})
    isActive: boolean;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
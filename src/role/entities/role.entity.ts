import { Column, Entity, PrimaryGeneratedColumn, ManyToMany, JoinTable } from "typeorm";
import { User } from "src/users/entities/user.entity";

@Entity('roles')
export class Role {
    @PrimaryGeneratedColumn()
    role_id: number;

    @Column({ nullable: false, unique: true})
    role_name: string;

    @Column()
    role_description: string;

    @ManyToMany(() => User)
    @JoinTable({
        name: 'user_roles',
        joinColumn: { name: 'role_id' },
        inverseJoinColumn: { name: 'user_id' }
    })
    user_roles: User[];
}

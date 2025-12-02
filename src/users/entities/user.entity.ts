import { Role } from "src/role/entities/role.entity";
import { UserSession } from "src/user-session/entities/user-session.entity";
import { Column, CreateDateColumn, Entity, JoinTable, ManyToMany, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity('users')
export class User {
    @PrimaryGeneratedColumn()
    user_id: number;

    @Column()
    user_first_name: string;

    @Column()
    user_last_name: string;

    @Column()
    user_password: string;

    @Column({ unique: true, nullable: false })
    user_email: string;

    @Column({ unique: true })
    user_phone: string;

    @Column({ nullable: true })
    user_avatar: string;

    @Column()
    user_status: boolean;

    @ManyToMany(() => Role)
    @JoinTable({
        name: 'user_roles',
        joinColumn: { name: 'user_id' },
        inverseJoinColumn: { name: 'role_id' }
    })
    user_roles: Role[];

    @CreateDateColumn()
    user_created_at: Date;

    @UpdateDateColumn()
    user_updated_at: Date;

    @OneToMany(() => UserSession, (userSession) => userSession.user)
    sessions: UserSession[];
}

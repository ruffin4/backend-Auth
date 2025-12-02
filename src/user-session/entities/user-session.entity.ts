import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';

@Entity()
export class UserSession {
  @PrimaryGeneratedColumn('uuid')
  session_id: string;

  @ManyToOne(() => User, user => user.sessions)
  user: User;

  @Column()
  user_agent: string;

  @Column()
  ip_address: string;

  @Column({ nullable: true })
  platform: string;
  
  @Column({ nullable: true })
  refresh_token: string;

  @CreateDateColumn()
  login_at: Date;

  @Column({ type: 'timestamp', nullable: true })
  logout_at: Date;

  @Column({ type: 'timestamp', nullable: true })
  expires_at: Date;
}
import { Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { initialAdmin } from './data/seed-data';
import { User } from '../auth/entities/user.entity';

@Injectable()
export class SeedService {

  private readonly logger = new Logger('SeedService');

  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  /**
   * Crea el primer usuario admin SOLO si todavía no existe. No borra ni
   * toca ningún otro dato — seguro de ejecutar más de una vez (es
   * idempotente: si ya hay un admin con ese email, no hace nada).
   */
  async runSeed() {
    try {
      const existing = await this.userRepository.findOne({
        where: { email: initialAdmin.email },
      });

      if (existing) {
        return { message: `El usuario ${initialAdmin.email} ya existe, no se hizo ningún cambio.` };
      }

      const admin = this.userRepository.create(initialAdmin);
      await this.userRepository.save(admin);

      return { message: `Usuario admin creado: ${initialAdmin.email} (password: Abc123). Cámbiala apenas entres.` };
    } catch (error) {
      this.logger.error('Error ejecutando el seed', error?.stack ?? error);
      throw new InternalServerErrorException(
        `Error ejecutando el seed: ${error?.message ?? 'error desconocido'}`,
      );
    }
  }
}

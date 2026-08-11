import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

import { SeedService } from './seed.service';

@ApiTags('Seed')
@Controller('seed')
export class SeedController {
  constructor(private readonly seedService: SeedService) {}

  @Get()
  @ApiOperation({
    summary: 'Crea el primer usuario admin (solo si no existe)',
    description:
      'Idempotente y no destructivo: NO borra ni modifica ningún dato existente. ' +
      'Si el usuario admin@test.com ya existe, no hace nada.',
  })
  @ApiResponse({ status: 200, description: 'Seed ejecutado' })
  executeSeed() {
    return this.seedService.runSeed();
  }
}

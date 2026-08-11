import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { CampaignsService } from '../campaigns/campaigns.service';
import { Auth } from '../auth/decorators';
import { ValidRoles } from '../auth/interfaces';

@ApiTags('Dashboard')
@ApiBearerAuth()
@Auth(ValidRoles.admin, ValidRoles.mailMasivo)
@Controller('dashboard')
export class DashboardController {
  constructor(private readonly campaignsService: CampaignsService) {}

  @Get('metrics')
  @ApiOperation({ summary: 'Métricas generales para el dashboard' })
  getMetrics() {
    return this.campaignsService.getDashboardMetrics();
  }
}

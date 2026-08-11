import { Module } from '@nestjs/common';
import { CampaignsModule } from '../campaigns/campaigns.module';
import { DashboardController } from './dashboard.controller';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [CampaignsModule, AuthModule],
  controllers: [DashboardController],
})
export class DashboardModule {}

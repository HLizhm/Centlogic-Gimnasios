import { Controller, Get, Query } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import {
  DashboardResponseDto,
  DashboardStatsDto,
  RecentMemberDto,
  PendingMembershipDto,
} from './dto';

@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  /**
   * GET /api/dashboard
   * Obtiene todos los datos del dashboard
   */
  @Get()
  async getDashboard(): Promise<DashboardResponseDto> {
    return this.dashboardService.getDashboardData();
  }

  /**
   * GET /api/dashboard/stats
   * Obtiene solo las estadísticas
   */
  @Get('stats')
  async getStats(): Promise<DashboardStatsDto> {
    return this.dashboardService.getStats();
  }

  /**
   * GET /api/dashboard/recent-members
   * Obtiene miembros recientes
   * @param limit - Número de resultados (default: 5)
   */
  @Get('recent-members')
  async getRecentMembers(@Query('limit') limit?: string): Promise<RecentMemberDto[]> {
    const limitNumber = limit ? parseInt(limit, 10) : 5;
    return this.dashboardService.getRecentMembers(limitNumber);
  }

  /**
   * GET /api/dashboard/pending-memberships
   * Obtiene membresías pendientes
   * @param limit - Número de resultados (default: 10)
   */
  @Get('pending-memberships')
  async getPendingMemberships(
    @Query('limit') limit?: string,
  ): Promise<PendingMembershipDto[]> {
    const limitNumber = limit ? parseInt(limit, 10) : 10;
    return this.dashboardService.getPendingMemberships(limitNumber);
  }
}

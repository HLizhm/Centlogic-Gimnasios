import { Injectable } from '@nestjs/common';
import {
  DashboardResponseDto,
  DashboardStatsDto,
  RecentMemberDto,
  PendingMembershipDto,
} from './dto';

@Injectable()
export class DashboardService {
  /**
   * Obtiene todos los datos del dashboard
   * Actualmente retorna datos mock
   */
  async getDashboardData(): Promise<DashboardResponseDto> {
    const stats = this.getMockStats();
    const recentMembers = this.getMockRecentMembers();
    const pendingMemberships = this.getMockPendingMemberships();

    return {
      stats,
      recentMembers,
      pendingMemberships,
    };
  }

  /**
   * Obtiene estadísticas generales del gimnasio
   */
  async getStats(): Promise<DashboardStatsDto> {
    return this.getMockStats();
  }

  /**
   * Obtiene lista de miembros registrados recientemente
   */
  async getRecentMembers(limit: number = 5): Promise<RecentMemberDto[]> {
    return this.getMockRecentMembers().slice(0, limit);
  }

  /**
   * Obtiene lista de membresías pendientes de pago
   */
  async getPendingMemberships(limit: number = 10): Promise<PendingMembershipDto[]> {
    return this.getMockPendingMemberships().slice(0, limit);
  }

  // ==================== MOCK DATA ====================

  private getMockStats(): DashboardStatsDto {
    return {
      totalUsers: 1284,
      totalUsersChange: 12.5,
      activeMemberships: 892,
      activeMembershipsChange: 8.2,
      monthlyRevenue: 45231,
      monthlyRevenueChange: 15.3,
      totalBranches: 5,
      totalBranchesChange: 0,
    };
  }

  private getMockRecentMembers(): RecentMemberDto[] {
    return [
      {
        id: '1',
        fullName: 'Carlos Mendoza',
        code: 'CLI-1001',
        membershipType: 'Premium',
        membershipStatus: 'activa',
        createdAt: new Date('2024-12-15'),
      },
      {
        id: '2',
        fullName: 'María García',
        code: 'CLI-1002',
        membershipType: 'Básica',
        membershipStatus: 'activa',
        createdAt: new Date('2024-12-15'),
      },
      {
        id: '3',
        fullName: 'Juan Pérez',
        code: 'CLI-1003',
        membershipType: 'Premium',
        membershipStatus: 'sin pagar',
        createdAt: new Date('2024-12-14'),
      },
      {
        id: '4',
        fullName: 'Ana Rodríguez',
        code: 'CLI-1004',
        membershipType: 'VIP',
        membershipStatus: 'activa',
        createdAt: new Date('2024-12-14'),
      },
      {
        id: '5',
        fullName: 'Luis Torres',
        code: 'CLI-1005',
        membershipType: 'Básica',
        membershipStatus: 'sin pagar',
        createdAt: new Date('2024-12-13'),
      },
      {
        id: '6',
        fullName: 'Carmen Silva',
        code: 'CLI-1006',
        membershipType: 'Premium',
        membershipStatus: 'activa',
        createdAt: new Date('2024-12-13'),
      },
      {
        id: '7',
        fullName: 'Roberto Martínez',
        code: 'CLI-1007',
        membershipType: 'Básica',
        membershipStatus: 'activa',
        createdAt: new Date('2024-12-12'),
      },
    ];
  }

  private getMockPendingMemberships(): PendingMembershipDto[] {
    return [
      {
        id: '3',
        fullName: 'Juan Pérez',
        code: 'CLI-1003',
        expirationDate: new Date('2024-01-13'),
        status: 'Pendiente',
      },
      {
        id: '5',
        fullName: 'Luis Torres',
        code: 'CLI-1005',
        expirationDate: new Date('2024-01-11'),
        status: 'Pendiente',
      },
      {
        id: '8',
        fullName: 'Patricia López',
        code: 'CLI-1008',
        expirationDate: new Date('2024-01-15'),
        status: 'Pendiente',
      },
      {
        id: '9',
        fullName: 'Miguel Ángel Ruiz',
        code: 'CLI-1009',
        expirationDate: new Date('2024-01-16'),
        status: 'Pendiente',
      },
      {
        id: '10',
        fullName: 'Laura Sánchez',
        code: 'CLI-1010',
        expirationDate: new Date('2024-01-18'),
        status: 'Pendiente',
      },
    ];
  }
}

import { Test, TestingModule } from '@nestjs/testing';
import { DashboardService } from './dashboard.service';

describe('DashboardService', () => {
  let service: DashboardService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DashboardService],
    }).compile();

    service = module.get<DashboardService>(DashboardService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('getDashboardData', () => {
    it('should return complete dashboard data', async () => {
      const result = await service.getDashboardData();
      
      expect(result).toBeDefined();
      expect(result).toHaveProperty('stats');
      expect(result).toHaveProperty('recentMembers');
      expect(result).toHaveProperty('pendingMemberships');
    });
  });

  describe('getStats', () => {
    it('should return mock stats', async () => {
      const result = await service.getStats();
      
      expect(result.totalUsers).toBe(1284);
      expect(result.activeMemberships).toBe(892);
      expect(result.monthlyRevenue).toBe(45231);
      expect(result.totalBranches).toBe(5);
    });

    it('should include change percentages', async () => {
      const result = await service.getStats();
      
      expect(result.totalUsersChange).toBe(12.5);
      expect(result.activeMembershipsChange).toBe(8.2);
      expect(result.monthlyRevenueChange).toBe(15.3);
    });
  });

  describe('getRecentMembers', () => {
    it('should return array of recent members', async () => {
      const result = await service.getRecentMembers();
      
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBeGreaterThan(0);
    });

    it('should limit results correctly', async () => {
      const result = await service.getRecentMembers(3);
      
      expect(result.length).toBe(3);
    });

    it('should include Carlos Mendoza as first member', async () => {
      const result = await service.getRecentMembers();
      
      expect(result[0].fullName).toBe('Carlos Mendoza');
      expect(result[0].code).toBe('CLI-1001');
      expect(result[0].membershipType).toBe('Premium');
    });
  });

  describe('getPendingMemberships', () => {
    it('should return pending memberships', async () => {
      const result = await service.getPendingMemberships();
      
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBeGreaterThan(0);
    });

    it('should include Juan Pérez in pending list', async () => {
      const result = await service.getPendingMemberships();
      const juanPerez = result.find(m => m.code === 'CLI-1003');
      
      expect(juanPerez).toBeDefined();
      expect(juanPerez.fullName).toBe('Juan Pérez');
      expect(juanPerez.status).toBe('Pendiente');
    });
  });
});

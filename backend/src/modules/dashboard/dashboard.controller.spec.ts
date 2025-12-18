import { Test, TestingModule } from '@nestjs/testing';
import { DashboardController } from './dashboard.controller';
import { DashboardService } from './dashboard.service';

describe('DashboardController', () => {
  let controller: DashboardController;
  let service: DashboardService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DashboardController],
      providers: [DashboardService],
    }).compile();

    controller = module.get<DashboardController>(DashboardController);
    service = module.get<DashboardService>(DashboardService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('getDashboard', () => {
    it('should return dashboard data', async () => {
      const result = await controller.getDashboard();
      
      expect(result).toBeDefined();
      expect(result.stats).toBeDefined();
      expect(result.recentMembers).toBeDefined();
      expect(result.pendingMemberships).toBeDefined();
    });

    it('should return correct stats structure', async () => {
      const result = await controller.getDashboard();
      
      expect(result.stats).toHaveProperty('totalUsers');
      expect(result.stats).toHaveProperty('activeMemberships');
      expect(result.stats).toHaveProperty('monthlyRevenue');
      expect(result.stats).toHaveProperty('totalBranches');
    });
  });

  describe('getStats', () => {
    it('should return only stats', async () => {
      const result = await controller.getStats();
      
      expect(result).toBeDefined();
      expect(result.totalUsers).toBe(1284);
      expect(result.activeMemberships).toBe(892);
    });
  });

  describe('getRecentMembers', () => {
    it('should return default 5 recent members', async () => {
      const result = await controller.getRecentMembers();
      
      expect(result).toBeDefined();
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBe(5);
    });

    it('should return limited number of members', async () => {
      const result = await controller.getRecentMembers('3');
      
      expect(result.length).toBe(3);
    });

    it('should return members with correct structure', async () => {
      const result = await controller.getRecentMembers();
      const member = result[0];
      
      expect(member).toHaveProperty('id');
      expect(member).toHaveProperty('fullName');
      expect(member).toHaveProperty('code');
      expect(member).toHaveProperty('membershipType');
      expect(member).toHaveProperty('membershipStatus');
    });
  });

  describe('getPendingMemberships', () => {
    it('should return pending memberships', async () => {
      const result = await controller.getPendingMemberships();
      
      expect(result).toBeDefined();
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBeGreaterThan(0);
    });

    it('should return limited pending memberships', async () => {
      const result = await controller.getPendingMemberships('2');
      
      expect(result.length).toBe(2);
    });
  });
});

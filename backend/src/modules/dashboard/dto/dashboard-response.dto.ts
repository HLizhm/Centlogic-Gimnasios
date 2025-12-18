import { DashboardStatsDto } from './dashboard-stats.dto';
import { RecentMemberDto } from './recent-member.dto';
import { PendingMembershipDto } from './pending-membership.dto';

export class DashboardResponseDto {
  stats: DashboardStatsDto;
  recentMembers: RecentMemberDto[];
  pendingMemberships: PendingMembershipDto[];
}

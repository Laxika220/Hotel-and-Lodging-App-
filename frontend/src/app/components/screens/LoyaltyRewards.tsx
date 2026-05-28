import { Gift, Star, TrendingUp, Award, Zap, Crown, Trophy, Sparkles } from "lucide-react";

interface LoyaltyMember {
  id: number;
  name: string;
  email: string;
  tier: "bronze" | "silver" | "gold" | "platinum";
  points: number;
  totalSpent: number;
  visits: number;
  joinDate: string;
  avatar: string;
}

const members: LoyaltyMember[] = [
  { id: 1, name: "Sarah Johnson", email: "sarah.j@email.com", tier: "platinum", points: 8450, totalSpent: 12500, visits: 28, joinDate: "Jan 2024", avatar: "SJ" },
  { id: 2, name: "Michael Chen", email: "mchen@email.com", tier: "gold", points: 5680, totalSpent: 8900, visits: 18, joinDate: "Feb 2024", avatar: "MC" },
  { id: 3, name: "Emma Davis", email: "emma.d@email.com", tier: "silver", points: 3200, totalSpent: 5400, visits: 12, joinDate: "Mar 2024", avatar: "ED" },
  { id: 4, name: "James Wilson", email: "jwilson@email.com", tier: "gold", points: 6100, totalSpent: 9200, visits: 20, joinDate: "Jan 2024", avatar: "JW" },
  { id: 5, name: "Lisa Brown", email: "lisa.b@email.com", tier: "bronze", points: 1450, totalSpent: 2800, visits: 6, joinDate: "Apr 2024", avatar: "LB" },
];

const tierConfig = {
  bronze: { label: "Bronze", color: "text-amber-700", bgColor: "bg-amber-100", icon: Award, gradient: "from-amber-400 to-amber-600" },
  silver: { label: "Silver", color: "text-slate-700", bgColor: "bg-slate-200", icon: Star, gradient: "from-slate-400 to-slate-600" },
  gold: { label: "Gold", color: "text-yellow-700", bgColor: "bg-yellow-100", icon: Trophy, gradient: "from-yellow-400 to-yellow-600" },
  platinum: { label: "Platinum", color: "text-purple-700", bgColor: "bg-purple-100", icon: Crown, gradient: "from-purple-400 to-purple-600" },
};

const offers = [
  { id: 1, title: "20% Off Next Stay", description: "Valid for 7 days", points: 500, category: "Accommodation", available: 156 },
  { id: 2, title: "Free Breakfast Upgrade", description: "Continental to Full Buffet", points: 300, category: "Dining", available: 89 },
  { id: 3, title: "Spa Treatment - 50% Off", description: "Any spa service", points: 800, category: "Wellness", available: 42 },
  { id: 4, title: "Late Checkout", description: "Checkout until 6 PM", points: 200, category: "Service", available: 234 },
  { id: 5, title: "Room Upgrade", description: "Next tier room category", points: 1000, category: "Accommodation", available: 67 },
];

export function LoyaltyRewards() {
  const totalMembers = members.length;
  const avgPoints = Math.round(members.reduce((sum, m) => sum + m.points, 0) / totalMembers);
  const totalRedemptions = 1247;

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Loyalty & Rewards Program</h1>
          <p className="text-slate-600 mt-1">Member rewards, points, and exclusive offers</p>
        </div>
        <button className="px-4 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-all shadow-lg shadow-amber-500/30">
          Create New Offer
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-lg transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-600 text-sm">Total Members</p>
              <h3 className="text-3xl font-bold text-slate-900 mt-2">{totalMembers}</h3>
              <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                +24 this month
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Gift className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-lg transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-600 text-sm">Avg Points</p>
              <h3 className="text-3xl font-bold text-amber-600 mt-2">{avgPoints.toLocaleString()}</h3>
              <p className="text-xs text-slate-500 mt-1">Per member</p>
            </div>
            <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-amber-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-lg transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-600 text-sm">Total Redemptions</p>
              <h3 className="text-3xl font-bold text-green-600 mt-2">{totalRedemptions}</h3>
              <p className="text-xs text-slate-500 mt-1">This month</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Star className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-lg transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-600 text-sm">Platinum Members</p>
              <h3 className="text-3xl font-bold text-purple-600 mt-2">
                {members.filter((m) => m.tier === "platinum").length}
              </h3>
              <p className="text-xs text-slate-500 mt-1">Top tier guests</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Crown className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Membership Tiers */}
      <div className="bg-white rounded-xl p-6 border border-slate-200">
        <h3 className="font-bold text-lg text-slate-900 mb-6">Membership Tiers</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {Object.entries(tierConfig).map(([tier, config]) => {
            const count = members.filter((m) => m.tier === tier).length;
            return (
              <div key={tier} className={`p-6 rounded-xl border-2 ${config.bgColor} border-current/30 hover:shadow-lg transition-all`}>
                <div className={`w-16 h-16 bg-gradient-to-br ${config.gradient} rounded-full flex items-center justify-center mb-4 mx-auto`}>
                  <config.icon className="w-8 h-8 text-white" />
                </div>
                <h4 className={`text-center font-bold text-xl mb-2 ${config.color}`}>{config.label}</h4>
                <p className="text-center text-2xl font-bold text-slate-900 mb-1">{count}</p>
                <p className="text-center text-sm text-slate-600">members</p>
                <div className="mt-4 pt-4 border-t border-current/20 space-y-1">
                  <p className="text-xs text-slate-700 text-center">
                    {tier === "bronze" && "0 - 2,000 points"}
                    {tier === "silver" && "2,001 - 5,000 points"}
                    {tier === "gold" && "5,001 - 8,000 points"}
                    {tier === "platinum" && "8,001+ points"}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Available Offers */}
      <div className="bg-white rounded-xl p-6 border border-slate-200">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-lg text-slate-900">Available Discount Offers</h3>
          <div className="flex gap-2">
            <button className="px-3 py-1 bg-slate-900 text-white rounded-lg text-sm font-medium">All</button>
            <button className="px-3 py-1 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 text-sm font-medium">
              Accommodation
            </button>
            <button className="px-3 py-1 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 text-sm font-medium">
              Dining
            </button>
            <button className="px-3 py-1 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 text-sm font-medium">
              Wellness
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {offers.map((offer) => (
            <div key={offer.id} className="p-5 bg-gradient-to-br from-slate-50 to-white border border-slate-200 rounded-xl hover:shadow-lg transition-all">
              <div className="flex items-start justify-between mb-3">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center">
                  <Gift className="w-6 h-6 text-white" />
                </div>
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">{offer.category}</span>
              </div>
              <h4 className="font-bold text-slate-900 mb-1">{offer.title}</h4>
              <p className="text-sm text-slate-600 mb-4">{offer.description}</p>
              <div className="flex items-center justify-between pt-3 border-t border-slate-200">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-500" />
                  <span className="font-bold text-amber-600">{offer.points} pts</span>
                </div>
                <span className="text-xs text-slate-500">{offer.available} available</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Member List */}
      <div className="bg-white rounded-xl border border-slate-200">
        <div className="p-6 border-b border-slate-200">
          <h3 className="font-bold text-lg text-slate-900">Loyalty Members</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left p-4 text-sm font-medium text-slate-700">Member</th>
                <th className="text-left p-4 text-sm font-medium text-slate-700">Tier</th>
                <th className="text-left p-4 text-sm font-medium text-slate-700">Points</th>
                <th className="text-left p-4 text-sm font-medium text-slate-700">Total Spent</th>
                <th className="text-left p-4 text-sm font-medium text-slate-700">Visits</th>
                <th className="text-left p-4 text-sm font-medium text-slate-700">Member Since</th>
                <th className="text-left p-4 text-sm font-medium text-slate-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {members.map((member) => {
                const config = tierConfig[member.tier];
                return (
                  <tr key={member.id} className="border-b border-slate-100 hover:bg-slate-50 transition-all">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 bg-gradient-to-br ${config.gradient} rounded-full flex items-center justify-center text-white font-semibold`}>
                          {member.avatar}
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">{member.name}</p>
                          <p className="text-xs text-slate-500">{member.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${config.color} ${config.bgColor} flex items-center gap-1 w-fit`}>
                        <config.icon className="w-3 h-3" />
                        {config.label}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-amber-500" />
                        <span className="font-bold text-slate-900">{member.points.toLocaleString()}</span>
                      </div>
                    </td>
                    <td className="p-4 font-medium text-slate-900">${member.totalSpent.toLocaleString()}</td>
                    <td className="p-4 text-slate-700">{member.visits}</td>
                    <td className="p-4 text-sm text-slate-600">{member.joinDate}</td>
                    <td className="p-4">
                      <button className="px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all text-sm font-medium">
                        View Profile
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Rewards Activity */}
      <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
        <div className="flex items-center gap-3 mb-6">
          <Sparkles className="w-6 h-6" />
          <h3 className="font-bold text-lg">Recent Rewards Activity</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-white/20 backdrop-blur-sm rounded-lg">
            <p className="text-sm text-purple-100 mb-1">Last Hour</p>
            <p className="text-3xl font-bold">24</p>
            <p className="text-sm text-purple-100">Points redeemed</p>
          </div>
          <div className="p-4 bg-white/20 backdrop-blur-sm rounded-lg">
            <p className="text-sm text-purple-100 mb-1">Today</p>
            <p className="text-3xl font-bold">156</p>
            <p className="text-sm text-purple-100">Offers claimed</p>
          </div>
          <div className="p-4 bg-white/20 backdrop-blur-sm rounded-lg">
            <p className="text-sm text-purple-100 mb-1">This Week</p>
            <p className="text-3xl font-bold">892</p>
            <p className="text-sm text-purple-100">Points earned</p>
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useMemo } from 'react';
import { Profile, Post } from '../types';
import { TrendingUp, Users, Heart, Eye } from 'lucide-react';

interface AnalyticsProps {
  activeProfile: Profile;
  posts: Post[];
}

export const Analytics: React.FC<AnalyticsProps> = ({ activeProfile, posts }) => {
  const stats = useMemo(() => {
    const totalPosts = posts.length;
    const totalLikes = posts.reduce((sum, post) => sum + (post.likes || 0), 0);
    const avgLikes = totalPosts > 0 ? Math.round(totalLikes / totalPosts) : 0;
    
    // Mock reach calculation (e.g. likes * 50)
    const reach = totalLikes * 50 + 1200; 
    
    // Engagement rate: (Total Likes / Followers) * 100
    // Assuming 12.5k followers from the UI
    const followers = 12500;
    const engagement = ((totalLikes / followers) * 100).toFixed(1);

    return {
      totalPosts,
      totalLikes,
      avgLikes,
      reach: (reach / 1000).toFixed(1) + 'k',
      engagement: engagement + '%'
    };
  }, [posts]);

  const weekly = useMemo(() => {
    const now = new Date();
    const day = now.getDay();
    const diffToMonday = (day + 6) % 7;
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - diffToMonday);
    weekStart.setHours(0, 0, 0, 0);
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 7);

    const scheduledThisWeek = posts.filter((post) => {
      if (!post.scheduledAt) return false;
      const date = new Date(post.scheduledAt);
      return date >= weekStart && date < weekEnd;
    }).length;

    const target = 7;
    const value = Math.min(scheduledThisWeek, target);
    const percent = Math.round((value / target) * 100);

    return {
      scheduledThisWeek,
      target,
      percent,
    };
  }, [posts]);

  return (
    <div className="flex-1 p-8 overflow-y-auto bg-vapor-bg">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">Analytics</h2>
        <p className="text-gray-400">Performance metrics for {activeProfile.handle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard 
          icon={<Users className="text-vapor-cyan" />} 
          label="Followers" 
          value="12.5k" 
          trend="+5.2%" 
          trendUp={true}
        />
        <StatCard 
          icon={<Heart className="text-vapor-pink" />} 
          label="Avg. Likes" 
          value={stats.avgLikes.toString()} 
          trend="+12%" 
          trendUp={true}
        />
        <StatCard 
          icon={<Eye className="text-vapor-purple" />} 
          label="Reach" 
          value={stats.reach} 
          trend="-2.1%" 
          trendUp={false}
        />
        <StatCard 
          icon={<TrendingUp className="text-vapor-yellow" />} 
          label="Engagement" 
          value={stats.engagement} 
          trend="+0.5%" 
          trendUp={true}
        />
      </div>
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-white">Weekly Progress</h3>
            <p className="text-xs text-gray-400 mt-1">
              {weekly.scheduledThisWeek} / {weekly.target} scheduled posts this week
            </p>
          </div>
          <span className="text-sm font-semibold text-vapor-cyan">
            {weekly.percent}%
          </span>
        </div>
        <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-vapor-pink via-vapor-purple to-vapor-cyan shadow-[0_0_15px_rgba(59,130,246,0.7)]"
            style={{ width: `${weekly.percent}%` }}
          />
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon, label, value, trend, trendUp }: any) => (
  <div className="bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-colors">
    <div className="flex justify-between items-start mb-2">
      <div className="p-2 bg-white/5 rounded-lg">{icon}</div>
      <span className={`text-xs font-bold ${trendUp ? 'text-green-400' : 'text-red-400'}`}>{trend}</span>
    </div>
    <p className="text-gray-400 text-sm">{label}</p>
    <p className="text-2xl font-bold text-white mt-1">{value}</p>
  </div>
);

const LocationBar = ({ city, percent, color }: any) => (
  <div>
    <div className="flex justify-between text-sm mb-1">
      <span className="text-gray-300">{city}</span>
      <span className="text-gray-500">{percent}%</span>
    </div>
    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
      <div className={`h-full ${color}`} style={{ width: `${percent}%` }}></div>
    </div>
  </div>
);

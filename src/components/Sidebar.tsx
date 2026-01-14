import React from 'react';
import { Profile } from '../types';
import clsx from 'clsx';
import { Settings, BarChart2, LayoutGrid } from 'lucide-react';

export type ViewType = 'dashboard' | 'analytics' | 'settings';

interface SidebarProps {
  profiles: Profile[];
  activeProfileId: string;
  onSelectProfile: (id: string) => void;
  scheduledCounts?: Record<string, number>;
  activeView: ViewType;
  onSelectView: (view: ViewType) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  profiles, 
  activeProfileId, 
  onSelectProfile, 
  scheduledCounts = {},
  activeView,
  onSelectView
}) => {
  return (
    <div className="w-64 h-screen bg-vapor-surface border-r border-white/10 flex flex-col p-4 shrink-0 overflow-y-auto">
      <div className="mb-8 pl-2">
        <h1 
          onClick={() => onSelectView('dashboard')}
          className="text-2xl font-bold bg-gradient-to-r from-vapor-pink to-vapor-cyan bg-clip-text text-transparent filter drop-shadow-[0_0_10px_rgba(255,42,109,0.5)] cursor-pointer"
        >
          NEO-POST
        </h1>
        <p className="text-[10px] text-gray-400 tracking-[0.2em] mt-1">DASHBOARD v1.0</p>
      </div>

      <div className="space-y-8">
        <div>
          <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4 pl-2">Personas</h2>
          <div className="space-y-2">
            {profiles.map((profile) => {
              const isActive = profile.id === activeProfileId && activeView === 'dashboard';
              const count = scheduledCounts[profile.id] || 0;
              
              return (
                <button
                  key={profile.id}
                  onClick={() => {
                    onSelectProfile(profile.id);
                    onSelectView('dashboard');
                  }}
                  className={clsx(
                    "w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-300 relative overflow-hidden group",
                    isActive ? "bg-white/5 shadow-[0_0_20px_rgba(0,0,0,0.3)]" : "hover:bg-white/5"
                  )}
                >
                  {isActive && (
                    <div 
                      className={clsx(
                        "absolute left-0 top-1/2 -translate-y-1/2 h-8 w-1 rounded-r-full transition-colors duration-300",
                        profile.themeColor === 'pink' && "bg-vapor-pink shadow-neon-pink",
                        profile.themeColor === 'cyan' && "bg-vapor-cyan shadow-neon-cyan",
                        profile.themeColor === 'purple' && "bg-vapor-purple shadow-neon-purple",
                      )}
                    />
                  )}
                  
                  <div className="relative ml-2">
                    <img 
                      src={profile.avatar} 
                      alt={profile.name}
                      className={clsx(
                        "w-10 h-10 rounded-full object-cover border-2 transition-all duration-300",
                        isActive && profile.themeColor === 'pink' ? "border-vapor-pink shadow-neon-pink" :
                        isActive && profile.themeColor === 'cyan' ? "border-vapor-cyan shadow-neon-cyan" :
                        isActive && profile.themeColor === 'purple' ? "border-vapor-purple shadow-neon-purple" :
                        "border-transparent group-hover:border-white/20"
                      )}
                    />
                    {/* Status Dot */}
                    {count > 0 && (
                      <div className="absolute -top-1 -right-1 w-4 h-4 bg-vapor-yellow rounded-full border-2 border-vapor-surface flex items-center justify-center">
                        <span className="text-[8px] font-bold text-black">{count}</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="text-left flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                       <p className={clsx("font-medium transition-colors truncate", isActive ? "text-white" : "text-gray-400 group-hover:text-white")}>
                         {profile.name}
                       </p>
                    </div>
                    <p className="text-xs text-gray-500 truncate">{profile.handle}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div>
           <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4 pl-2">System</h2>
           <div className="space-y-1">
             <SidebarItem 
               icon={<LayoutGrid size={20} />} 
               label="Dashboard" 
               isActive={activeView === 'dashboard'} 
               onClick={() => onSelectView('dashboard')} 
             />
             <SidebarItem 
               icon={<BarChart2 size={20} />} 
               label="Analytics" 
               isActive={activeView === 'analytics'} 
               onClick={() => onSelectView('analytics')} 
             />
             <SidebarItem 
               icon={<Settings size={20} />} 
               label="Settings" 
               isActive={activeView === 'settings'} 
               onClick={() => onSelectView('settings')} 
             />
           </div>
        </div>
      </div>
      
      <div className="mt-auto pt-6 border-t border-white/5">
        <div className="p-3 rounded-xl bg-gradient-to-r from-vapor-purple/20 to-vapor-pink/20 border border-white/10">
            <p className="text-xs text-white mb-1 font-medium">Pro Plan</p>
            <p className="text-[10px] text-gray-400">Expires in 12 days</p>
        </div>
      </div>
    </div>
  );
};

const SidebarItem = ({ icon, label, isActive, onClick }: any) => (
  <button 
    onClick={onClick}
    className={clsx(
      "w-full flex items-center gap-3 p-3 rounded-xl transition-colors relative",
      isActive ? "bg-white/5 text-white" : "text-gray-400 hover:text-white hover:bg-white/5"
    )}
  >
    {isActive && (
      <div className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-0.5 bg-white rounded-r-full" />
    )}
    {icon}
    <span className="text-sm">{label}</span>
  </button>
);

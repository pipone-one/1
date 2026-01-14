import React, { useState } from 'react';
import { Bell, Moon, Shield, User, HelpCircle, LogOut } from 'lucide-react';

export const Settings = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(true);

  return (
    <div className="flex-1 p-8 overflow-y-auto bg-vapor-bg">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">Settings</h2>
        <p className="text-gray-400">Manage your preferences and account</p>
      </div>

      <div className="max-w-2xl space-y-6">
        <Section title="General">
          <SettingItem icon={<Moon size={20} />} label="Dark Mode" toggle={true} checked={darkMode} onChange={() => setDarkMode(!darkMode)} />
          <SettingItem icon={<Bell size={20} />} label="Notifications" toggle={true} checked={notifications} onChange={() => setNotifications(!notifications)} />
        </Section>

        <Section title="Account">
          <SettingItem icon={<User size={20} />} label="Profile Settings" arrow={true} />
          <SettingItem icon={<Shield size={20} />} label="Privacy & Security" arrow={true} />
        </Section>

        <Section title="Support">
          <SettingItem icon={<HelpCircle size={20} />} label="Help Center" arrow={true} />
          <button className="w-full flex items-center gap-3 p-4 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl transition-colors mt-4">
            <LogOut size={20} />
            <span className="font-medium">Sign Out</span>
          </button>
        </Section>
        
        <div className="text-center pt-8 pb-4">
           <p className="text-xs text-gray-600">Neo-Post Dashboard v1.0.2</p>
           <p className="text-[10px] text-gray-700 mt-1">Build 2024.10.14</p>
        </div>
      </div>
    </div>
  );
};

const Section = ({ title, children }: any) => (
  <div>
    <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 pl-2">{title}</h3>
    <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden divide-y divide-white/5">
      {children}
    </div>
  </div>
);

const SettingItem = ({ icon, label, toggle, checked, arrow, onChange }: any) => (
  <div 
    className="flex items-center justify-between p-4 hover:bg-white/5 transition-colors cursor-pointer group"
    onClick={onChange}
  >
    <div className="flex items-center gap-3 text-gray-300 group-hover:text-white">
      {icon}
      <span>{label}</span>
    </div>
    {toggle && (
      <div className={`w-10 h-6 rounded-full p-1 transition-colors ${checked ? 'bg-vapor-cyan' : 'bg-gray-700'}`}>
        <div className={`w-4 h-4 rounded-full bg-white transition-transform ${checked ? 'translate-x-4' : ''}`} />
      </div>
    )}
    {arrow && (
      <div className="text-gray-600 group-hover:text-gray-400">→</div>
    )}
  </div>
);

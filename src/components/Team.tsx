import React from 'react';
import { Profile } from '../types';
import { UserPlus, Mail, MoreHorizontal } from 'lucide-react';

export const Team = () => {
  const handleInvite = () => {
    const email = prompt("Enter email address to invite:");
    if (email) {
      alert(`Invitation sent to ${email}!`);
    }
  };

  return (
    <div className="flex-1 p-8 overflow-y-auto bg-vapor-bg">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Team Members</h2>
          <p className="text-gray-400">Manage access and roles</p>
        </div>
        <button 
          onClick={handleInvite}
          className="flex items-center gap-2 px-4 py-2 bg-vapor-cyan text-black rounded-lg font-medium hover:bg-vapor-cyan/90 transition-colors"
        >
          <UserPlus size={18} />
          <span>Invite Member</span>
        </button>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
        <div className="grid grid-cols-12 gap-4 p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider border-b border-white/5">
          <div className="col-span-4">User</div>
          <div className="col-span-3">Role</div>
          <div className="col-span-3">Status</div>
          <div className="col-span-2 text-right">Actions</div>
        </div>
        
        <TeamMember 
          name="Alex Chen" 
          email="alex@neopost.app" 
          role="Admin" 
          status="Active" 
          avatar="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop"
        />
        <TeamMember 
          name="Sarah Miller" 
          email="sarah@neopost.app" 
          role="Editor" 
          status="Active" 
          avatar="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
        />
        <TeamMember 
          name="Jordan Taylor" 
          email="jordan@neopost.app" 
          role="Viewer" 
          status="Pending" 
          avatar="https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop"
        />
      </div>
    </div>
  );
};

const TeamMember = ({ name, email, role, status, avatar }: any) => (
  <div className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-white/5 transition-colors border-b border-white/5 last:border-0">
    <div className="col-span-4 flex items-center gap-3">
      <img src={avatar} alt={name} className="w-10 h-10 rounded-full object-cover" />
      <div>
        <p className="text-white font-medium">{name}</p>
        <p className="text-gray-500 text-xs">{email}</p>
      </div>
    </div>
    <div className="col-span-3">
      <span className="text-gray-300 text-sm">{role}</span>
    </div>
    <div className="col-span-3">
      <span className={`text-xs px-2 py-1 rounded-full ${
        status === 'Active' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
      }`}>
        {status}
      </span>
    </div>
    <div className="col-span-2 flex justify-end gap-2">
      <button className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors">
        <Mail size={16} />
      </button>
      <button className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors">
        <MoreHorizontal size={16} />
      </button>
    </div>
  </div>
);

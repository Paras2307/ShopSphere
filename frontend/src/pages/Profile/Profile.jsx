import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { updateUserProfile } from '../../services/authService';
import Button from '../../components/Button/Button';
import { FiUser, FiMail, FiShield, FiSave } from 'react-icons/fi';
import { toast } from 'react-toastify';

const Profile = () => {
  const { user, setUser } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const updated = await updateUserProfile({ name, email });
      setUser(updated);
      toast.success('Profile updated successfully!');
    } catch (err) {
      toast.error('Failed to update profile.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900">Account Settings</h1>
        <p className="text-xs text-slate-500 mt-1">Manage your personal profile and account credentials</p>
      </div>

      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs space-y-6">
        <div className="flex items-center gap-4 pb-6 border-b border-slate-200">
          <div className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center text-white text-2xl font-black uppercase shadow-sm">
            {user?.name ? user.name[0] : 'U'}
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">{user?.name || 'ShopSphere Member'}</h3>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[11px] font-bold mt-1 border border-blue-200">
              <FiShield className="w-3 h-3" /> Role: {user?.role || 'User'}
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Full Name</label>
            <div className="relative">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm focus:bg-white focus:outline-none focus:border-blue-500"
              />
              <FiUser className="absolute left-3.5 top-3 text-slate-400 w-4 h-4" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Email Address</label>
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm focus:bg-white focus:outline-none focus:border-blue-500"
              />
              <FiMail className="absolute left-3.5 top-3 text-slate-400 w-4 h-4" />
            </div>
          </div>

          <Button type="submit" loading={loading} className="py-3 text-sm gap-2">
            <FiSave /> Save Changes
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Profile;


import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { supabase } from '@/lib/supabaseClient';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import {
  LayoutDashboard, CheckSquare, Flag, Package, Plus, Edit2, Trash2, RefreshCw, Activity, Users, Mail, Zap, Search
} from 'lucide-react';

const Admin = () => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [progressData, setProgressData] = useState([]);
  const [logs, setLogs] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [newItem, setNewItem] = useState({ phase: '', task: '', status: 'Pending', progress: 0 });

  // Realtime subscription and data fetching
  useEffect(() => {
    fetchData();

    const channel = supabase
      .channel('admin-dashboard')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'project_progress' }, (payload) => {
        toast({ title: 'Realtime Update', description: `Change detected in ${payload.table}` });
        fetchData();
      })
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'logs' }, (payload) => {
        setLogs(prev => [payload.new, ...prev]);
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const fetchData = async () => {
    setLoading(true);
    const { data: progData } = await supabase.from('project_progress').select('*').order('created_at', { ascending: false });
    const { data: logData } = await supabase.from('logs').select('*').order('created_at', { ascending: false }).limit(20);
    const { data: contactData } = await supabase.from('contacts').select('*').order('created_at', { ascending: false });
    const { data: subData } = await supabase.from('subscriptions').select('*').order('created_at', { ascending: false });

    if (progData) setProgressData(progData);
    if (logData) setLogs(logData);
    if (contactData) setContacts(contactData);
    if (subData) setSubscriptions(subData);
    setLoading(false);
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    const { error } = await supabase.from('project_progress').insert([newItem]);
    if (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    } else {
      toast({ title: 'Success', description: 'Task created successfully' });
      setNewItem({ phase: '', task: '', status: 'Pending', progress: 0 });
      fetchData();
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure?')) return;
    const { error } = await supabase.from('project_progress').delete().eq('id', id);
    if (!error) {
      toast({ title: 'Deleted', description: 'Item removed' });
      fetchData();
    }
  };

  const tabs = [
    { id: 'dashboard', label: 'Realtime Dashboard', icon: Activity },
    { id: 'tasks', label: 'Tasks Management', icon: CheckSquare },
    { id: 'contacts', label: 'Contacts', icon: Mail },
    { id: 'subscriptions', label: 'Subscriptions', icon: Zap },
    { id: 'milestones', label: 'Milestones', icon: Flag },
    { id: 'modules', label: 'Modules', icon: Package },
  ];

  return (
    <>
      <Helmet>
        <title>Admin Panel - Markeet Scope</title>
      </Helmet>

      <div className="min-h-screen bg-[#0A2540] pt-24 pb-12 px-4 md:px-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-white">Admin Panel</h1>
          <Button onClick={fetchData} variant="outline" className="border-white/10 text-white"><RefreshCw className="w-4 h-4 mr-2" /> Refresh</Button>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1 space-y-2">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${activeTab === tab.id ? 'bg-[#42FFB6] text-[#0A2540] font-bold' : 'bg-[#1A1F25] text-white hover:bg-white/10'
                  }`}
              >
                <tab.icon className="w-5 h-5" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-4">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[#1A1F25] border border-white/10 rounded-xl p-6"
            >
              {activeTab === 'dashboard' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-white mb-4">System Activity Logs</h2>
                  <div className="bg-[#0A2540] rounded-lg border border-white/5 overflow-hidden">
                    {loading ? <div className="p-4 text-white">Loading logs...</div> : (
                      <div className="divide-y divide-white/5">
                        {logs.map((log) => (
                          <div key={log.id} className="p-4 flex items-center justify-between hover:bg-white/5">
                            <div>
                              <span className="text-[#42FFB6] font-mono text-xs mr-2">[{new Date(log.created_at).toLocaleTimeString()}]</span>
                              <span className="text-white font-medium">{log.task || 'System'}</span>
                              <span className="text-white/60 text-sm ml-2">- {log.message}</span>
                            </div>
                            <span className={`px-2 py-1 rounded text-xs ${log.status === 'Success' ? 'bg-green-500/20 text-green-400' : 'bg-blue-500/20 text-blue-400'}`}>
                              {log.status}
                            </span>
                          </div>
                        ))}
                        {logs.length === 0 && <div className="p-4 text-white/50 text-center">No recent logs</div>}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'tasks' && (
                <div>
                  <h2 className="text-xl font-bold text-white mb-6">Manage Tasks</h2>

                  {/* Add Task Form */}
                  <form onSubmit={handleCreateTask} className="grid md:grid-cols-5 gap-4 mb-8 p-4 bg-[#0A2540] rounded-lg border border-white/5">
                    <input
                      placeholder="Phase"
                      value={newItem.phase}
                      onChange={e => setNewItem({ ...newItem, phase: e.target.value })}
                      className="bg-[#1A1F25] border border-white/10 rounded px-3 py-2 text-white"
                      required
                    />
                    <input
                      placeholder="Task Name"
                      value={newItem.task}
                      onChange={e => setNewItem({ ...newItem, task: e.target.value })}
                      className="bg-[#1A1F25] border border-white/10 rounded px-3 py-2 text-white md:col-span-2"
                      required
                    />
                    <select
                      value={newItem.status}
                      onChange={e => setNewItem({ ...newItem, status: e.target.value })}
                      className="bg-[#1A1F25] border border-white/10 rounded px-3 py-2 text-white"
                    >
                      <option>Pending</option>
                      <option>In Progress</option>
                      <option>Completed</option>
                    </select>
                    <Button type="submit" className="bg-[#42FFB6] text-[#0A2540] hover:bg-[#42FFB6]/90"><Plus className="w-4 h-4 mr-2" /> Add</Button>
                  </form>

                  {/* Tasks List */}
                  <div className="space-y-2">
                    {progressData.map(item => (
                      <div key={item.id} className="flex items-center justify-between p-4 bg-[#0A2540] rounded-lg border border-white/5 hover:border-[#42FFB6]/30 transition-colors">
                        <div className="flex-1 grid md:grid-cols-4 gap-4 items-center">
                          <span className="text-[#42FFB6] text-sm font-semibold">{item.phase}</span>
                          <span className="text-white font-medium md:col-span-2">{item.task}</span>
                          <span className="text-white/60 text-sm">{item.status}</span>
                        </div>
                        <div className="flex gap-2 ml-4">
                          <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-white/50 hover:text-white"><Edit2 className="w-4 h-4" /></Button>
                          <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-red-400 hover:bg-red-500/10" onClick={() => handleDelete(item.id)}><Trash2 className="w-4 h-4" /></Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {(activeTab === 'milestones' || activeTab === 'modules') && (
                <div className="text-center py-12 text-white/50">
                  <Package className="w-16 h-16 mx-auto mb-4 opacity-20" />
                  <p>Module management interfaces coming soon.</p>
                </div>
              )}

              {activeTab === 'contacts' && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-white">Contact Messages</h2>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        placeholder="Search contacts..."
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        className="bg-[#0A2540] border border-white/10 rounded-lg pl-10 pr-4 py-2 text-white text-sm focus:border-[#42FFB6] outline-none"
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    {contacts
                      .filter(c => c.email.toLowerCase().includes(searchTerm.toLowerCase()) || c.name.toLowerCase().includes(searchTerm.toLowerCase()))
                      .map(contact => (
                        <div key={contact.id} className="bg-[#0A2540] p-4 rounded-lg border border-white/5">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <h3 className="text-[#42FFB6] font-bold">{contact.name}</h3>
                              <p className="text-white/60 text-sm">{contact.email}</p>
                            </div>
                            <span className="text-xs text-white/40">{new Date(contact.created_at).toLocaleDateString()}</span>
                          </div>
                          <p className="text-gray-300 text-sm mt-2">{contact.message}</p>
                        </div>
                      ))}
                    {contacts.length === 0 && <div className="text-white/50 text-center py-8">No messages found</div>}
                  </div>
                </div>
              )}

              {activeTab === 'subscriptions' && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-white">Newsletter Subscriptions</h2>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        placeholder="Search emails..."
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        className="bg-[#0A2540] border border-white/10 rounded-lg pl-10 pr-4 py-2 text-white text-sm focus:border-[#42FFB6] outline-none"
                      />
                    </div>
                  </div>
                  <div className="bg-[#0A2540] rounded-lg border border-white/5 overflow-hidden">
                    <table className="w-full text-left">
                      <thead className="bg-white/5 text-white/60 text-xs uppercase">
                        <tr>
                          <th className="p-4">Email</th>
                          <th className="p-4">Date</th>
                          <th className="p-4">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {subscriptions
                          .filter(s => s.email.toLowerCase().includes(searchTerm.toLowerCase()))
                          .map(sub => (
                            <tr key={sub.id} className="hover:bg-white/5 transition-colors">
                              <td className="p-4 text-white">{sub.email}</td>
                              <td className="p-4 text-white/60 text-sm">{new Date(sub.created_at).toLocaleDateString()}</td>
                              <td className="p-4"><span className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs">Active</span></td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                    {subscriptions.length === 0 && <div className="text-white/50 text-center py-8">No subscriptions found</div>}
                  </div>
                </div>
              )}

            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Admin;

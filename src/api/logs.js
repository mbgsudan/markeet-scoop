
import { supabase } from '@/lib/supabaseClient';

// Fetch all logs
export const fetchLogs = async () => {
  try {
    const { data, error } = await supabase
      .from('logs')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return { ok: true, data };
  } catch (error) {
    console.error('Error fetching logs:', error);
    return { ok: false, error: error.message };
  }
};

// Insert a log entry
export const logAction = async ({ message, phase, task, status }) => {
  try {
    const { data, error } = await supabase
      .from('logs')
      .insert([{
        message,
        phase,
        task,
        status,
        created_at: new Date().toISOString()
      }])
      .select();

    if (error) throw error;
    return { ok: true, data };
  } catch (error) {
    console.error('Error creating log:', error);
    return { ok: false, error: error.message };
  }
};

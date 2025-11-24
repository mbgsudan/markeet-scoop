
import { supabase } from '@/lib/supabaseClient';
import { logAction } from './logs';

// Fetch all progress items
export const fetchProgress = async () => {
  try {
    const { data, error } = await supabase
      .from('project_progress')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return { ok: true, data };
  } catch (error) {
    console.error('Error fetching progress:', error);
    return { ok: false, error: error.message };
  }
};

// Insert new progress item
export const createProgress = async (progressData) => {
  try {
    const { data, error } = await supabase
      .from('project_progress')
      .insert([progressData])
      .select();

    if (error) throw error;

    // Log the action
    await logAction({
      message: 'Progress Updated',
      phase: progressData.phase,
      task: progressData.task,
      status: progressData.status
    });

    return { ok: true, data };
  } catch (error) {
    console.error('Error creating progress:', error);
    return { ok: false, error: error.message };
  }
};

// Update existing progress
export const updateProgress = async (id, updates) => {
  try {
    const { data, error } = await supabase
      .from('project_progress')
      .update(updates)
      .eq('id', id)
      .select();

    if (error) throw error;

    await logAction({
      message: 'Progress Item Modified',
      phase: updates.phase || 'Unknown',
      task: updates.task || 'Unknown',
      status: updates.status || 'Updated'
    });

    return { ok: true, data };
  } catch (error) {
    console.error('Error updating progress:', error);
    return { ok: false, error: error.message };
  }
};

// Delete progress
export const deleteProgress = async (id) => {
  try {
    const { error } = await supabase
      .from('project_progress')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return { ok: true };
  } catch (error) {
    return { ok: false, error: error.message };
  }
};

import { supabase } from '@/lib/supabase/client';

export async function getWorkflows(userId: string) {
  try {
    const { data, error } = await supabase
      .from('workflows')
      .select('*')
      .eq('user_id', userId)
      .order('updated_at', { ascending: false });

    if (error) throw error;

    return {
      success: true,
      data,
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message,
    };
  }
}

export async function getWorkflowById(workflowId: string, userId: string) {
  try {
    const { data, error } = await supabase
      .from('workflows')
      .select('*')
      .eq('id', workflowId)
      .eq('user_id', userId)
      .single();

    if (error) throw error;

    return {
      success: true,
      data,
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message,
    };
  }
}

export async function createWorkflow(userId: string, workflowData: any) {
  try {
    const { data, error } = await supabase
      .from('workflows')
      .insert([
        {
          user_id: userId,
          name: workflowData.name,
          description: workflowData.description || '',
          canvas_data: workflowData.canvas_data || { nodes: [], edges: [] },
          status: 'draft',
        },
      ])
      .select()
      .single();

    if (error) throw error;

    return {
      success: true,
      data,
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message,
    };
  }
}

export async function updateWorkflow(
  workflowId: string,
  userId: string,
  updates: any
) {
  try {
    const { data, error } = await supabase
      .from('workflows')
      .update(updates)
      .eq('id', workflowId)
      .eq('user_id', userId)
      .select()
      .single();

    if (error) throw error;

    return {
      success: true,
      data,
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message,
    };
  }
}

export async function deleteWorkflow(workflowId: string, userId: string) {
  try {
    const { error } = await supabase
      .from('workflows')
      .delete()
      .eq('id', workflowId)
      .eq('user_id', userId);

    if (error) throw error;

    return {
      success: true,
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message,
    };
  }
}

export async function executeWorkflow(workflowId: string, userId: string) {
  try {
    const workflowResult = await getWorkflowById(workflowId, userId);
    if (!workflowResult.success) {
      throw new Error('Workflow not found');
    }

    const { data: execution, error } = await supabase
      .from('workflow_executions')
      .insert([
        {
          workflow_id: workflowId,
          status: 'running',
          started_at: new Date().toISOString(),
        },
      ])
      .select()
      .single();

    if (error) throw error;

    setTimeout(async () => {
      await supabase
        .from('workflow_executions')
        .update({
          status: 'completed',
          completed_at: new Date().toISOString(),
          result_data: { message: 'Workflow executed successfully' },
        })
        .eq('id', execution.id);
    }, 1000);

    return {
      success: true,
      data: execution,
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message,
    };
  }
}

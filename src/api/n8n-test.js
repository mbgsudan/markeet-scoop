
import { logAction } from './logs';

export const triggerN8nWebhook = async (payload) => {
  const webhookUrl = 'https://markeedscoop.app.n8n.cloud/webhook/update-progress';
  
  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...payload,
        timestamp: new Date().toISOString()
      }),
    });

    const result = await response.json();

    // Log the n8n trigger
    await logAction({
      message: 'n8n Webhook Triggered',
      phase: payload.phase || 'n8n',
      task: payload.task || 'Manual Trigger',
      status: response.ok ? 'Success' : 'Failed'
    });

    return { ok: response.ok, data: result };
  } catch (error) {
    console.error('n8n webhook error:', error);
    return { ok: false, error: error.message };
  }
};

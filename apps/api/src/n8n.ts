import axios from 'axios'

const N8N_BASE = "http://localhost:5678";

export const triggerWorkflow = async (
  webhookPath: string,
  payload: any
) => {
  const res = await axios.post(
    `${N8N_BASE}/webhook/${webhookPath}`,
    payload
  );
  return res.data;
};

// /api/webhook.js
export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Método não permitido' });
    }
    try {
        const payload = req.body;
        console.log('🔔 Webhook Asaas recebido:', payload);
        // O payload contém `paymentId` e `status`
        // Aqui você pode salvar o status em um banco ou em memória.
        // Para simplificar, vamos apenas responder OK.
        return res.status(200).json({ received: true });
    } catch (err) {
        console.error('❌ Erro no webhook:', err);
        return res.status(500).json({ error: 'Erro interno' });
    }
}

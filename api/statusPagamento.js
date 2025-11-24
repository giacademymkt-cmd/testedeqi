export default async function handler(req, res) {
  const { id } = req.query;
  if (!id) return res.status(400).json({ error: "ID do pagamento é necessário" });

  try {
    const token = process.env.MP_ACCESS_TOKEN || "TEST-YOUR-TOKEN-HERE";
    
    const response = await fetch(`https://api.mercadopago.com/v1/payments/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    
    const data = await response.json();
    
    // Log para debug
    console.log(`Status do pagamento ${id}:`, data.status);
    
    res.status(200).json({ status: data.status });
  } catch (err) {
    console.error("Erro ao checar status:", err);
    res.status(500).json({ error: "Erro ao checar status do pagamento" });
  }
}


export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Método não permitido" });

  try {
    const { valor, descricao, userName } = req.body;
    const ASAAS_API_KEY = process.env.ASAAS_API_KEY;

    console.log("🔄 Criando customer...");

    // Criar customer
    const customerResponse = await fetch('https://www.asaas.com/api/v3/customers', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'access_token': ASAAS_API_KEY
      },
      body: JSON.stringify({
        name: userName || 'Cliente Teste QI',
        email: `cliente${Date.now()}@testqi.com`,
        cpfCnpj: '11144477735' // CPF de teste válido
      })
    });

    const customer = await customerResponse.json();

    if (!customerResponse.ok || !customer.id) {
      console.error("❌ Erro ao criar customer:", customer);
      return res.status(500).json({ error: 'Erro ao criar customer', details: customer });
    }

    const customerId = customer.id;
    console.log("✅ Customer criado:", customerId);

    // Criar cobrança Pix
    console.log("🔄 Criando cobrança...");
    const response = await fetch('https://www.asaas.com/api/v3/payments', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'access_token': ASAAS_API_KEY
      },
      body: JSON.stringify({
        customer: customerId,
        billingType: 'PIX',
        value: Number(valor),
        dueDate: new Date().toISOString().split('T')[0],
        description: descricao || 'Teste de QI - Resultado',
        externalReference: userName || 'user'
      })
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("❌ Erro ao criar cobrança:", data);
      return res.status(response.status).json({ error: 'Erro ao criar cobrança', details: data });
    }

    console.log("✅ Cobrança criada:", data.id);

    // Buscar QR Code Pix
    console.log("🔄 Buscando QR Code...");

    const qrCodeResponse = await fetch(`https://www.asaas.com/api/v3/payments/${data.id}/pixQrCode`, {
      method: 'GET',
      headers: {
        'access_token': ASAAS_API_KEY
      }
    });

    const qrCodeData = await qrCodeResponse.json();

    console.log("✅ QR Code gerado!");

    res.status(200).json({
      id: data.id,
      status: data.status,
      transaction_amount: data.value,
      point_of_interaction: {
        qr_code: qrCodeData.payload,
        qr_code_base64: qrCodeData.encodedImage
      }
    });

  } catch (err) {
    console.error("❌ Erro geral:", err);
    res.status(500).json({ error: "Erro interno", details: err.message });
  }
}

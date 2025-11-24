import QRCode from 'qrcode';
import crypto from 'crypto';

class Pix {
  constructor(pixKey, description, merchantName, merchantCity, txid, amount) {
    this.pixKey = pixKey;
    this.description = description;
    this.merchantName = merchantName;
    this.merchantCity = merchantCity;
    this.txid = txid;
    this.amount = amount.toFixed(2);

    this.ID_PAYLOAD_FORMAT_INDICATOR = '00';
    this.ID_MERCHANT_ACCOUNT_INFORMATION = '26';
    this.ID_MERCHANT_ACCOUNT_INFORMATION_GUI = '00';
    this.ID_MERCHANT_ACCOUNT_INFORMATION_KEY = '01';
    this.ID_MERCHANT_ACCOUNT_INFORMATION_DESCRIPTION = '02';
    this.ID_MERCHANT_CATEGORY_CODE = '52';
    this.ID_TRANSACTION_CURRENCY = '53';
    this.ID_TRANSACTION_AMOUNT = '54';
    this.ID_COUNTRY_CODE = '58';
    this.ID_MERCHANT_NAME = '59';
    this.ID_MERCHANT_CITY = '60';
    this.ID_ADDITIONAL_DATA_FIELD_TEMPLATE = '62';
    this.ID_ADDITIONAL_DATA_FIELD_TEMPLATE_TXID = '05';
    this.ID_CRC16 = '63';
  }

  _getValue(id, value) {
    const size = String(value.length).padStart(2, '0');
    return id + size + value;
  }

  _getMerchantAccountInformation() {
    const gui = this._getValue(this.ID_MERCHANT_ACCOUNT_INFORMATION_GUI, 'br.gov.bcb.pix');
    const key = this._getValue(this.ID_MERCHANT_ACCOUNT_INFORMATION_KEY, this.pixKey);
    const description = this.description ? this._getValue(this.ID_MERCHANT_ACCOUNT_INFORMATION_DESCRIPTION, this.description) : '';

    return this._getValue(this.ID_MERCHANT_ACCOUNT_INFORMATION, gui + key + description);
  }

  _getAdditionalDataFieldTemplate() {
    const txid = this._getValue(this.ID_ADDITIONAL_DATA_FIELD_TEMPLATE_TXID, this.txid);
    return this._getValue(this.ID_ADDITIONAL_DATA_FIELD_TEMPLATE, txid);
  }

  getPayload() {
    const payload = [
      this._getValue(this.ID_PAYLOAD_FORMAT_INDICATOR, '01'),
      this._getMerchantAccountInformation(),
      this._getValue(this.ID_MERCHANT_CATEGORY_CODE, '0000'),
      this._getValue(this.ID_TRANSACTION_CURRENCY, '986'),
      this._getValue(this.ID_TRANSACTION_AMOUNT, this.amount),
      this._getValue(this.ID_COUNTRY_CODE, 'BR'),
      this._getValue(this.ID_MERCHANT_NAME, this.merchantName),
      this._getValue(this.ID_MERCHANT_CITY, this.merchantCity),
      this._getAdditionalDataFieldTemplate(),
      this.ID_CRC16 + '04',
    ].join('');

    return payload + this._getCRC16(payload);
  }

  _getCRC16(payload) {
    function ord(str) {
      return str.charCodeAt(0);
    }
    function dechex(number) {
      if (number < 0) {
        number = 0xFFFFFFFF + number + 1;
      }
      return parseInt(number, 10).toString(16);
    }

    // ADDS NULL TO THE END OF THE STRING
    payload = payload + '\x00\x00';

    let polynomial = 0x1021;
    let crc = 0xFFFF;

    for (let i = 0; i < payload.length - 2; i++) {
      crc ^= (ord(payload.charAt(i)) << 8);
      for (let j = 0; j < 8; j++) {
        if ((crc & 0x8000)) {
          crc = ((crc << 1) ^ polynomial);
        } else {
          crc = (crc << 1);
        }
      }
    }

    crc = crc & 0xFFFF;
    let crc16 = dechex(crc).toUpperCase();
    if (crc16.length === 3) crc16 = '0' + crc16;
    if (crc16.length === 2) crc16 = '00' + crc16;
    if (crc16.length === 1) crc16 = '000' + crc16;
    return crc16;
  }
}

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Método não permitido" });

  try {
    const { valor, descricao } = req.body;
    const pixKey = process.env.PIX_KEY || 'gabrielgg.gomes030@gmail.com';

    // Gerar payload Pix estático válido
    const pix = new Pix(
      pixKey,
      descricao || 'Teste de QI',
      'Gabriel Gomes',
      'SAO PAULO',
      '***', // TXID genérico
      Number(valor)
    );

    const pixCode = pix.getPayload();

    // Gerar QR Code em base64
    const qrCodeDataURL = await QRCode.toDataURL(pixCode, {
      errorCorrectionLevel: 'M',
      type: 'image/png',
      width: 300,
      margin: 1,
    });

    const qrCodeBase64 = qrCodeDataURL.replace(/^data:image\/png;base64,/, '');

    // ID fictício pois não estamos criando na API (devido ao erro de permissão)
    const paymentId = `PIX-LOCAL-${Date.now()}`;

    const response = {
      id: paymentId,
      status: 'pending',
      transaction_amount: Number(valor),
      description: descricao || 'Desbloqueio resultado teste de QI',
      point_of_interaction: {
        qr_code: pixCode,
        qr_code_base64: qrCodeBase64,
      },
      warning: "Modo Offline: Pagamento não rastreável automaticamente devido a erro de permissão na API."
    };

    console.log("✅ Pagamento Pix (Local) gerado:", paymentId);

    res.status(200).json(response);
  } catch (err) {
    console.error("❌ Erro ao criar pagamento Pix:", err);
    res.status(500).json({ error: "Erro interno ao criar pagamento", details: err.message });
  }
}

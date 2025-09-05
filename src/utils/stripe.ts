import { supabase } from '../lib/supabase';
import QRCode from 'qrcode';

export interface CheckoutSessionResponse {
  sessionId: string;
  url?: string;
  clientSecret?: string;
  amountUSD?: number;
}

export interface VietQRResponse {
  qrUrl: string;
}

// =========================
// VietQR helper
// =========================
function padLen(str: string): string {
  return str.length.toString().padStart(2, '0');
}

function calculateCRC(str: string): number {
  let crc = 0xFFFF;
  for (let i = 0; i < str.length; i++) {
    crc ^= str.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) & 0xFFFF : (crc << 1) & 0xFFFF;
    }
  }
  return crc;
}

function generateVietQRPayload({
  bin,
  accountNo,
  accountName,
  amount,
  memo,
  isDynamic = true,
  city = 'HA NOI',
}: {
  bin: string;
  accountNo: string;
  accountName: string;
  amount: number;
  memo: string;
  isDynamic?: boolean;
  city?: string;
}): string {
  const guid = 'A000000727';
  const service = 'QRPUSH';
  const currency = '704';
  const country = 'VN';
  const mcc = '0000';

  const acquirerId = bin;
  const merchantId = accountNo;
  const paymentNetwork = '01' + padLen(acquirerId + merchantId) + acquirerId + merchantId;
  const serviceCode = '02' + padLen(service) + service;
  const merchantAccountInfo = '00' + padLen(guid) + guid + paymentNetwork + serviceCode;

  const maiId = '38';
  const mai = maiId + padLen(merchantAccountInfo) + merchantAccountInfo;

  const poi = '01' + '02' + (isDynamic ? '12' : '11');
  const txnAmount = '54' + padLen(amount.toString()) + amount.toString();
  const additional = '62' + padLen('08' + padLen(memo) + memo) + '08' + padLen(memo) + memo;
  const merchantName = '59' + padLen(accountName) + accountName;
  const merchantCity = '60' + padLen(city) + city;

  const payloadFormat = '00' + '02' + '01';
  const mccStr = '52' + '04' + mcc;
  const currencyStr = '53' + '03' + currency;
  const countryStr = '58' + '02' + country;

  let payload =
    payloadFormat +
    poi +
    mai +
    mccStr +
    currencyStr +
    txnAmount +
    countryStr +
    merchantName +
    merchantCity +
    additional +
    '63' +
    '04' +
    '0000';

  const crc = calculateCRC(payload).toString(16).toUpperCase().padStart(4, '0');
  payload = payload.slice(0, -4) + crc;

  return payload;
}

// =========================
// Checkout session
// =========================
export const createCheckoutSession = async (
  priceId: string,
  successUrl: string,
  cancelUrl: string,
  mode: 'subscription' | 'payment',
  embedded: boolean = false
): Promise<CheckoutSessionResponse> => {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session?.access_token) throw new Error('User not authenticated');

    const body: any = {
      price_id: priceId,
      success_url: successUrl,
      cancel_url: cancelUrl,
      mode,
      return_amount: true,
    };

    if (embedded) {
      body.ui_mode = 'embedded';
      body.return_url = successUrl;
    }

    // Call Supabase Edge Function (server code is inside this same file for demo)
    const response = await fetch(
      `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/stripe-checkout`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify(body),
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Failed to create checkout session');
    }

    return await response.json();
  } catch (error) {
    console.error('Error creating checkout session:', error);
    throw error;
  }
};

// =========================
// Exchange rate
// =========================
async function getUSDtoVNDRate(): Promise<number> {
  const response = await fetch('https://api.exchangerate.host/latest?base=USD&symbols=VND');
  if (!response.ok) throw new Error('Failed to fetch exchange rate');
  const data = await response.json();
  return data.rates.VND;
}

// =========================
// VietQR payment
// =========================
export const createVietQRPayment = async (
  amountVND: number,
  memo: string = 'CUBA'
): Promise<VietQRResponse> => {
  const bankBin = '970422'; // MB Bank
  const accountNo = '2022';
  const accountName = 'TW HỘI CHỮ THẬP ĐỎ VIỆT NAM';

  const payload = generateVietQRPayload({
    bin: bankBin,
    accountNo,
    accountName,
    amount: Math.round(amountVND),
    memo,
  });

  const qrUrl = await QRCode.toDataURL(payload, { errorCorrectionLevel: 'M', width: 300 });
  return { qrUrl };
};

// =========================
// Hybrid payment
// =========================
export const createHybridPayment = async (
  priceId: string,
  successUrl: string,
  cancelUrl: string,
  mode: 'subscription' | 'payment',
  memo: string = 'CUBA'
): Promise<{ checkout: CheckoutSessionResponse; vietQR: VietQRResponse }> => {
  const checkout = await createCheckoutSession(priceId, successUrl, cancelUrl, mode, true);
  if (!checkout.amountUSD) throw new Error('Amount in USD not returned from checkout session');

  const rate = await getUSDtoVNDRate();
  const amountVND = checkout.amountUSD * rate;
  const vietQR = await createVietQRPayment(amountVND, memo);

  return { checkout, vietQR };
};

// =========================
// User helpers
// =========================
export const getUserSubscription = async () => {
  const { data, error } = await supabase
    .from('stripe_user_subscriptions')
    .select('*')
    .maybeSingle();

  if (error) {
    console.error('Error fetching subscription:', error);
    return null;
  }
  return data;
};

export const getUserOrders = async () => {
  const { data, error } = await supabase
    .from('stripe_user_orders')
    .select('*')
    .order('order_date', { ascending: false });

  if (error) {
    console.error('Error fetching orders:', error);
    return [];
  }
  return data || [];
};

import { NextResponse } from 'next/server';

const STORE = {
  name: 'SHOP EASY',
  pixKey: 'briangabrielfsoares@gmail.com',
  mercadoPagoEmail: 'briangabrielfsoares@gmail.com'
};

export async function POST(request) {
  try {
    const token = process.env.MERCADO_PAGO_ACCESS_TOKEN;
    const publicUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
    const { items = [], buyer = {}, shipping = 0 } = await request.json();

    if (!items.length) {
      return NextResponse.json({ message: 'Carrinho vazio.' }, { status: 400 });
    }

    if (!token) {
      return NextResponse.json({
        mode: 'demo',
        message: 'Mercado Pago está preparado, mas falta configurar MERCADO_PAGO_ACCESS_TOKEN nas variáveis da Vercel. Por segurança, o token secreto nunca fica no GitHub.'
      });
    }

    const preference = {
      items: [
        ...items.map((item) => ({
          id: item.id,
          title: item.name,
          quantity: Number(item.qty || 1),
          unit_price: Number(item.price || 0),
          currency_id: 'BRL',
          picture_url: item.image
        })),
        ...(shipping > 0 ? [{ id: 'shipping', title: 'Frete SHOP EASY', quantity: 1, unit_price: Number(shipping), currency_id: 'BRL' }] : [])
      ],
      payer: {
        name: buyer.name || undefined,
        email: buyer.email || STORE.mercadoPagoEmail
      },
      back_urls: {
        success: `${publicUrl}/?payment=success`,
        pending: `${publicUrl}/?payment=pending`,
        failure: `${publicUrl}/?payment=failure`
      },
      auto_return: 'approved',
      statement_descriptor: 'SHOP EASY',
      metadata: {
        store: STORE.name,
        pix_key: STORE.pixKey,
        buyer_name: buyer.name || '',
        buyer_email: buyer.email || ''
      },
      payment_methods: {
        installments: 12
      }
    };

    const response = await fetch('https://api.mercadopago.com/checkout/preferences', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(preference)
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json({
        message: 'O Mercado Pago recusou a criação do checkout. Confira seu ACCESS_TOKEN no painel da Vercel.',
        details: data
      }, { status: 502 });
    }

    return NextResponse.json({
      id: data.id,
      init_point: data.init_point,
      sandbox_init_point: data.sandbox_init_point
    });
  } catch (error) {
    return NextResponse.json({ message: 'Erro interno ao criar checkout Mercado Pago.' }, { status: 500 });
  }
}

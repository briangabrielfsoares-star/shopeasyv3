import './globals.css';

export const metadata = {
  title: 'SHOP EASY - Produtos importados e ofertas',
  description: 'Marketplace SHOP EASY com Pix, Mercado Pago, carrinho, busca, pedidos, vendedor e admin.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}

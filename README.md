# SHOP EASY Marketplace V3

Projeto pronto para subir no GitHub e publicar na Vercel.

## O que já vem pronto

- Layout muito próximo da referência enviada, com visual limpo e sem emojis.
- Barra superior com: frete grátis acima de R$120, compra segura, reembolso grátis em até 4 dias e importados.
- Header com logo, busca funcional, minha conta, pedidos e carrinho.
- Menu de categorias funcional.
- Banner principal de importados igual ao estilo da imagem.
- Categorias em destaque.
- Produtos reais/populares encontrados em marketplaces como Shopee e Mercado Livre, com catálogo de demonstração.
- Botões funcionais: busca, categorias, filtros, favoritos, adicionar ao carrinho, finalizar compra, Pix, Mercado Pago, painel admin, painel vendedor e pedidos.
- Checkout com Pix usando a chave: briangabrielfsoares@gmail.com.
- Mercado Pago preparado para cartão, Pix e boleto por checkout seguro.
- Admin configurado visualmente para: briangabrielfsoares@gmail.com.

## Dados da loja já colocados

- Loja: SHOP EASY
- Pix: briangabrielfsoares@gmail.com
- Nome Pix: Brian Gabriel Freitas Soares
- Mercado Pago: briangabrielfsoares@gmail.com
- Frete grátis: acima de R$120
- Reembolso grátis: até 4 dias
- Admin: Brian
- Admin e-mail: briangabrielfsoares@gmail.com

## Como publicar na Vercel

1. Extraia o ZIP.
2. Suba a pasta no GitHub.
3. Entre na Vercel.
4. Clique em Add New Project.
5. Selecione o repositório do GitHub.
6. Framework: Next.js.
7. Clique em Deploy.

## Como ativar pagamento real Mercado Pago

Por segurança, o token secreto do Mercado Pago não pode ficar dentro do GitHub. Ele precisa ficar nas variáveis da Vercel.

Na Vercel, abra o projeto e vá em:

Settings > Environment Variables

Adicione:

```env
MERCADO_PAGO_ACCESS_TOKEN=SEU_ACCESS_TOKEN_DO_MERCADO_PAGO
NEXT_PUBLIC_SITE_URL=https://seu-site.vercel.app
```

Depois clique em Redeploy.

O botão "Mercado Pago / Cartão" já chama a rota `/api/checkout` e redireciona o comprador para o checkout seguro do Mercado Pago quando o token estiver configurado.

## Segurança importante

Não coloque senha de Gmail, token do Mercado Pago ou dados de cartão dentro do código. O Mercado Pago deve coletar os dados do cartão no checkout seguro deles.

## Rodar no computador

```bash
npm install
npm run dev
```

Abra:

```txt
http://localhost:3000
```

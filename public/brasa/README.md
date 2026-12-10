# Brasa — app de delivery de comida

Modelo pronto de app de delivery em tema escuro, com luz de brasa e animações, para apresentar e adaptar para clientes (hamburguerias, pizzarias, açaiterias, restaurantes).

Tudo fica em um único arquivo, `index.html`: HTML, CSS e JavaScript, sem build nem dependências. As ilustrações dos pratos são desenhadas em SVG, então ficam nítidas em qualquer tela.

## O que o app faz

- **Início:** endereço de entrega, notificações, busca, categorias, banner de ofertas que passa sozinho, "Populares agora" e "Perto de você".
- **Explorar:** busca que ignora acentos, filtros por categoria e restaurante, quatro ordenações.
- **Produto:** tamanho, adicionais pagos, retirar ingredientes, observação, quantidade e sugestões de acompanhamento. O preço é recalculado ao vivo.
- **Sacola:** barra até o frete grátis, cupons, endereço, forma de pagamento (Pix, cartão, dinheiro com troco) e resumo com taxas.
- **Pedido:** confirmação animada e acompanhamento num mapa noturno, com a moto andando pela rota e etapas com horário.
- **Favoritos e Perfil:** nome editável, histórico de pedidos e botão "Pedir de novo".
- **Ambientação:**
  - abertura com o logo;
  - brasas e fumaça no fundo;
  - vapor saindo dos pratos quentes;
  - prato voando até a sacola;
  - transições entre telas.
- Respeita a opção "reduzir movimento" do aparelho.

## Como abrir

- Abra `index.html` direto no navegador; ou
- Rode `npm start` na raiz do repositório e acesse `http://localhost:3000/brasa/`.

No celular o app ocupa a tela toda. No computador aparece dentro de uma moldura de celular.

## Como adaptar para um cliente

Tudo está no `index.html`:

| O que mudar | Onde |
|---|---|
| Nome da marca | `<title>`, tela de abertura (`id="splash"`) e textos |
| Cores | variáveis no início do `<style>` (`--or`, `--amb`, `--bg`…) |
| Restaurantes | constante `RS` |
| Cardápio, preços e descrições | constante `P` |
| Tamanhos, adicionais e "retirar" | constante `OPTS` (por categoria) |
| Categorias | constante `CATS` |
| Cupons | constante `COUPONS` e função `totals()` |
| Frete grátis (hoje R$ 60) e taxa de serviço | função `totals()` |
| Formas de pagamento | constante `PAYS` |
| Etapas do pedido | constante `STAGES` |

## Publicar

É um site estático: serve em qualquer hospedagem estática (Vercel, Netlify, GitHub Pages ou o próprio domínio do cliente). Basta enviar o `index.html`.

## Limitações e próximos passos para produção

Hoje é uma demonstração completa e navegável:

- O cardápio é de exemplo.
- A sacola, os favoritos e os pedidos ficam salvos só no navegador de quem usa.
- O acompanhamento da entrega é simulado.

Para um cliente real, os próximos passos são:

1. Backend com cardápio editável e pedidos, por exemplo Supabase ou Firebase.
2. Painel do restaurante para receber e atualizar pedidos.
3. Pagamento real: Pix e cartão via Mercado Pago, Stripe ou Pagar.me.
4. Login do cliente e notificações (WhatsApp ou push).
5. Fotos reais dos pratos, se o cliente preferir, no lugar das ilustrações.

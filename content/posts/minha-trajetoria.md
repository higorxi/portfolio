---
title: "De landing pages a dono de produto: minha trajetória como engenheiro"
summary: "Do primeiro freela em 2023 até responder por catálogo e cashback na Revi: o que mudou no meu jeito de programar em cada etapa."
date: 2026-11-01
draft: true
---

Comecei a programar para valer em 2023, ainda na faculdade, fazendo o que aparecia: landing pages, extensões de Chrome e ajustes em lojas Shopify, tudo por plataformas de freelance. Três anos depois, respondo pelos produtos de catálogo e cashback de uma plataforma que atende mais de 100 empresas. Este texto conta o caminho e o que cada etapa me ensinou.

## 2023: fazer funcionar

Minha régua era simples: a página abre, o botão clica, o cliente aprova. Eu dividia o tempo entre os freelas, o estágio na fábrica de software da faculdade e uma vaga de aprendiz na Ambev. Aprendi a entregar rápido e a conversar com quem não é técnico.

Esse foi o primeiro portfólio que publiquei:

![Meu primeiro portfólio, de 2024: gradiente azul, ilustração e "2+ anos de experiência".](/assets/blog/portfolio-antigo.jpg)

Hoje ele me parece um cartão de visita, não uma prova de engenharia. Faltava dizer o que eu decidia e o que eu era responsável por entregar.

## 2024: segurança e responsabilidade

Entrei na UCash como júnior em janeiro de 2024 e fui promovido a pleno em julho. O app de conversão de crédito mexia com pagamento, então a pergunta deixou de ser "funciona?" e passou a ser "o que acontece quando dá errado?". Liderei a recriação do app mobile na web com Next.js e refatorei partes do sistema com foco em segurança e integridade de dados.

![Produto em que trabalhei na UCash.](/assets/blog/ucash.jpg)

## 2025 em diante: integrações e dono de produto

Na Revi, o trabalho mudou de escala. A plataforma automatiza o marketing de e-commerces pelo WhatsApp, e quase tudo nela depende de dado vindo de fora: pedidos, clientes, catálogo. Hoje respondo pelos produtos de catálogo e cashback e acompanho mais de 30 integrações.

![A landing page da Revi, a plataforma onde trabalho.](/assets/blog/revi-landing.jpg)

Aqui aprendi que sistema integrado é sistema que convive com mensagem duplicada, atrasada e fora de ordem. Um webhook pode chegar duas vezes, ou não chegar. A defesa mais barata é tornar o processamento idempotente: processar o mesmo evento duas vezes dá o mesmo resultado que processar uma vez.

Este é um exemplo simplificado do padrão, escrito para este artigo, sem relação com código de produção:

```ts
async function handleWebhook(event: { id: string; type: string; payload: unknown }) {
  try {
    // A chave única em event.id impede que o mesmo evento seja gravado duas vezes
    await prisma.processedEvent.create({ data: { id: event.id } });
  } catch (err) {
    if (isUniqueViolation(err)) return; // já processado, ignora sem erro
    throw err;
  }

  await queue.add(event.type, event.payload, {
    jobId: event.id,
    attempts: 5,
    backoff: { type: "exponential", delay: 1000 },
  });
}
```

A fila separa duas preocupações: responder rápido ao remetente e processar com calma, com tentativas automáticas.

## O que aprendi

1. **Dado externo não é confiável.** Valide, deduplique e planeje para a falha.
2. **Ser dono de um produto é responder pelo resultado**, não só pelo código. Isso muda as perguntas que faço antes de começar.
3. **Escrever ajuda a pensar.** Por isso este blog existe.

Este é o portfólio de hoje, já com o blog:

![O portfólio atual.](/assets/blog/portfolio-novo.jpg)

## O que vem agora

Quero assumir uma posição sênior, onde eu possa continuar responsável por produtos de ponta a ponta. Nos próximos artigos, vou escrever sobre problemas que resolvi no caminho.

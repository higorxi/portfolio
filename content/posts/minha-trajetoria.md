---
title: "Do primeiro freela a dono de produto: minha trajetória"
summary: "Do primeiro freela em 2023 até responder por catálogo e cashback na Revi: o que mudou no meu jeito de programar em cada etapa."
date: 2026-11-01
draft: true
---

Tudo começou com meu irmão, [Victor Monteiro](https://www.linkedin.com/in/iamvictormt/). Ele trabalha com programação, sabe bem mais do que eu e foi quem me ajudou a entrar na área. Quando terminei o ensino médio, foi por influência dele que comecei a estudar software, e a primeira stack que aprendi foi a que ele usava.

Três anos depois, respondo pelos produtos de catálogo e cashback de uma plataforma que atende mais de 100 empresas. Este texto conta o caminho e o que cada etapa me ensinou.

## 2023: aprender e fazer funcionar

Estudei muito e por muitas fontes. O [Gustavo Guanabara](https://www.cursoemvideo.com/), do Curso em Vídeo, foi o início de tudo: foi nas aulas dele que a programação deixou de ser um mistério para mim. Depois vieram muitos outros cursos, sempre colocando em prática o que aprendia.

Os primeiros trabalhos vieram de freelas: extensões de Chrome para WhatsApp e alterações no Liquid da Shopify de um cliente que usava CartPanda. Em paralelo, tive o estágio na fábrica de software da faculdade e uma vaga de aprendiz na Ambev. Minha régua era simples: a página abre, o botão clica, o cliente aprova. Aprendi a entregar rápido e a conversar com quem não é técnico.

Esse foi o primeiro portfólio que publiquei:

![Meu primeiro portfólio, de 2024: gradiente azul, ilustração e "2+ anos de experiência".](/assets/blog/portfolio-antigo.jpg)

Hoje ele me parece um cartão de visita, não uma prova de engenharia. Faltava dizer o que eu decidia e o que eu era responsável por entregar.

## 2024: segurança e responsabilidade

Entrei na UCash como júnior em janeiro de 2024 e fui promovido a pleno em julho. O app de conversão de crédito mexia com pagamento, então a pergunta deixou de ser "funciona?" e passou a ser "o que acontece quando dá errado?". Liderei a recriação do app mobile na web com Next.js e refatorei partes do sistema com foco em segurança e integridade de dados.

![Produto em que trabalhei na UCash.](/assets/blog/ucash.jpg)

## 2025 em diante: integrações e dono de produto

Na Revi, o trabalho mudou de escala. A plataforma automatiza o marketing de e-commerces pelo WhatsApp, e quase tudo nela depende de dado vindo de fora: pedidos, clientes, catálogo. Hoje respondo pelos produtos de catálogo e cashback e acompanho mais de 30 integrações.

![A landing page da Revi, a plataforma onde trabalho.](/assets/blog/revi-landing.jpg)

Foi na Revi que minha mentalidade mais mudou. Passei a pensar como dono do produto: antes de abrir o editor, pergunto qual problema do cliente estou resolvendo e como saberei que resolvi. E conheci de perto a escalabilidade e as dificuldades dela. O que funciona em pequena escala deixa de funcionar com volume, e a empresa está crescendo, então cada decisão precisa aguentar o volume de amanhã. Venho aprendendo a vencer esses desafios um de cada vez, medindo, simplificando e automatizando o que dói.

Uma das lições mais práticas: sistema integrado é sistema que convive com mensagem duplicada, atrasada e fora de ordem. Um webhook pode chegar duas vezes, ou não chegar. A defesa mais barata é tornar o processamento idempotente: processar o mesmo evento duas vezes dá o mesmo resultado que processar uma vez.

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
3. **Escalar é um trabalho contínuo.** Cada ganho de volume mostra o próximo gargalo.
4. **Escrever ajuda a pensar.** Por isso este blog existe.

Este é o portfólio de hoje, já com o blog:

![O portfólio atual.](/assets/blog/portfolio-novo.jpg)

## O que vem agora

Quero seguir crescendo e assumindo cada vez mais responsabilidade sobre produtos de ponta a ponta. Nos próximos artigos, vou escrever sobre problemas que resolvi no caminho.

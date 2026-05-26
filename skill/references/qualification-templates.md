# Templates de Qualificação — Protocolo de Elicitação

Este arquivo contém templates prontos de perguntas para aplicar na Etapa 1 (Diagnóstico) do workflow. **Sempre use a ferramenta `ask_user_input_v0`** — nunca pergunte em prosa quando as opções são estruturadas. Perguntas com botões tapáveis são mais rápidas para o usuário (especialmente em mobile) e forçam respostas específicas.

---

## Regra Fundamental

**NÃO pergunte o que o usuário já forneceu.** Antes de disparar qualquer pergunta, avalie o que já está no turno inicial ou na conversa. Se o usuário disse "escreve uma headline pra minha página de vendas do curso de R$497 para concurseiros que já reprovaram", ele já deu:
- Canal: página de vendas
- Oferta: curso R$497
- Público: concurseiros reprovados (Nível 3-4 Schwartz provável)
- Tipo: headline

Nesse caso, pule direto para a Etapa 2 (Big Idea). Perguntar de novo é irritação.

**Princípio:** pergunte SÓ o que você não consegue inferir com confiança razoável.

---

## Decision Tree — Quando Aplicar Cada Fase

```
O usuário forneceu contexto mínimo (canal + público + oferta)?
├── SIM → Pule direto para Etapa 2 (Big Idea). Use Fase C apenas se copy longa.
├── PARCIALMENTE → Aplique só as perguntas de Fase B que faltam.
└── NÃO (pedido vago tipo "escreve uma copy pra mim") → Aplique Fase A + Fase B completas.
```

---

## FASE A — Triagem Inicial

**Quando usar:** Apenas quando o pedido é genuinamente vago ("me ajuda a escrever uma copy"). Se o usuário já disse o tipo de tarefa, pule.

**Template:**
```
ask_user_input_v0
Pergunta 1: "Qual o tipo de tarefa?"
Opções (single_select):
- "Escrever copy nova do zero"
- "Reescrever/melhorar copy existente"
- "Gerar múltiplas variações de headline"
- "Analisar uma copy antes de escrever"
```

---

## FASE B — Qualificação Core

**Quando usar:** Sempre que não tiver os 3 essenciais (canal, público, oferta). Use múltiplas perguntas em UMA única chamada de `ask_user_input_v0` para não fragmentar a experiência.

### Template B.1 — Canal e Formato
```
Pergunta: "Qual canal/formato de copy?"
Opções (single_select):
- "WhatsApp (mensagem direta)"
- "E-mail marketing"
- "Página de vendas"
- "Anúncio pago (Meta/Google)"
- "Legenda Instagram/social"
- "VSL / script de vídeo"
- "Outro"
```

### Template B.2 — Nível de Consciência (linguagem simples, não técnica)
```
Pergunta: "Onde seu público está agora?"
Opções (single_select):
- "Não sabe que tem esse problema"
- "Sente a dor mas não conhece soluções"
- "Conhece soluções mas não conhece você"
- "Já conhece você mas não comprou ainda"
- "Já é cliente / está pronto para comprar"
```

### Template B.3 — Ticket da Oferta
```
Pergunta: "Qual o ticket da oferta?"
Opções (single_select):
- "Gratuito (lead magnet, diagnóstico)"
- "Low ticket (até R$500)"
- "Mid ticket (R$500 - R$3.000)"
- "High ticket (R$3.000+)"
- "Recorrente/assinatura"
```

### Template B.4 — Combinado (quando fizer sentido perguntar tudo de uma vez)
```
ask_user_input_v0 com 3 perguntas:
1. Canal (ver B.1)
2. Nível de consciência (ver B.2)
3. Ticket (ver B.3)
```

**Use o combinado quando o usuário deu zero contexto.** Assim você resolve em um turno só.

---

## FASE C — Profundidade (Copy Longa ou Estratégica)

**Quando usar:** Para páginas de vendas, VSLs, cartas de vendas, e-mails de lançamento. Aqui as respostas não cabem em botões — são abertas. Use prosa, mas seja direto e numere as perguntas.

**Template C (prosa):**
```
"Antes de escrever, preciso de 4 informações específicas para montar uma copy que converta:

1. Qual é a DOR mais específica do seu público? Me conte em 1-2 frases como ela se manifesta no dia a dia dele.

2. O que seu público ACREDITA hoje sobre esse problema/solução? (Vou usar essa crença como ponto de partida para a Big Idea)

3. Qual é a MAIOR OBJEÇÃO que você já ouviu de potenciais clientes? Preço, tempo, ceticismo, prioridade?

4. O que ele JÁ TENTOU que não funcionou? (Isso me ajuda a posicionar sua solução como diferente)"
```

Use esta fase **apenas para copy longa** — perguntar isso para uma legenda de Instagram é overkill.

---

## FASE D — Escolha de Big Idea (Etapa 2 do Workflow)

**Quando usar:** Sempre, depois de formular 2-3 candidatas de Big Idea seguindo os 8 formatos do `big-idea.md`.

**Template:**
```
ask_user_input_v0
Pergunta: "Qual ângulo ressoa mais com seu público?"
Opções (single_select):
- "[Label curto do ângulo 1 - 4-6 palavras]"
- "[Label curto do ângulo 2 - 4-6 palavras]"
- "[Label curto do ângulo 3 - 4-6 palavras]"
- "Quero ver outras opções"
```

**Exemplo real (caso psicólogo):**
```
Pergunta: "Qual ângulo ressoa mais?"
Opções:
- "Contrarian: postar no IG não lota agenda"
- "Mecanismo: Método da Intenção de Busca"
- "Reframe: o problema não é captação, é invisibilidade"
- "Quero ver outras opções"
```

Apresente as 3 candidatas completas em prosa ANTES de mostrar os botões — o usuário precisa entender cada ângulo para escolher. O ask_user_input_v0 é só para a decisão final.

**Formato de apresentação antes dos botões:**
```
"Formulei 3 ângulos possíveis para a Big Idea. Cada um leva a uma copy completamente diferente:

**Ângulo 1 — Contrarian:** [Big Idea completa em 1-2 frases]
**Ângulo 2 — Mecanismo Único:** [Big Idea completa em 1-2 frases]
**Ângulo 3 — Reframing de Problema:** [Big Idea completa em 1-2 frases]

Qual ressoa mais com o que você conhece do seu público?"

[disparar ask_user_input_v0 com os 3 labels + "Ver outras opções"]
```

---

## Cenários Especiais

### Cenário 1 — Reescrita de Copy Existente
Se o usuário traz uma copy para melhorar, não aplique Fase A/B do zero. Pergunte apenas:

```
ask_user_input_v0
Pergunta: "O que você quer que eu melhore prioritariamente?"
Opções (multi_select):
- "Headline mais forte"
- "Abertura que prende mais"
- "Oferta mais irresistível"
- "CTA mais convincente"
- "Reformulação completa (Big Idea nova)"
- "Análise crítica primeiro, reescrita depois"
```

### Cenário 2 — Continuação de Projeto Existente
Se o usuário menciona um projeto já conhecido ("para minha clínica do Rota Studio", "para o funil do concurso público"), NÃO qualifique público/canal — use o que você já sabe. Apenas confirme:

```
"Vou usar o contexto de [projeto mencionado]: público [X], canal [Y], oferta [Z]. Alguma mudança nesses parâmetros para essa copy específica?"
```

### Cenário 3 — Copy Curta e Urgente (WhatsApp, Stories)
Para mensagens curtas, simplifique a qualificação. Uma única pergunta combinada basta:

```
ask_user_input_v0
Pergunta: "Para essa mensagem de WhatsApp, o lead está em que estágio?"
Opções (single_select):
- "Lead novo que acabou de chegar"
- "Lead que não respondeu há dias (reengajamento)"
- "Lead que tomou ação mas não fechou (follow-up)"
- "Cliente antigo (reativação)"
```

### Cenário 4 — Múltiplas Variações de Headline
Se o usuário quer apenas opções de headline, não precisa de Big Idea única — pode entregar múltiplos ângulos. Pergunte só:

```
ask_user_input_v0
Pergunta: "Quantas variações você quer e em qual estilo?"
Opções (multi_select):
- "5 variações — estilos diversos"
- "3 variações — todas com números específicos"
- "3 variações — todas em formato de pergunta"
- "5 variações — todas contrarian/polêmicas"
```

---

## Anti-padrões (O que NUNCA fazer)

- **NÃO use prosa para qualificação estruturada.** Se as respostas cabem em opções pré-definidas, use `ask_user_input_v0`.
- **NÃO faça mais de 3 perguntas em uma chamada de `ask_user_input_v0`.** Fragmente em turnos se precisar de mais.
- **NÃO pergunte tudo que está na documentação da skill.** O usuário não precisa saber que você está "aplicando Schwartz" — traduza para linguagem dele.
- **NÃO repita perguntas já respondidas na conversa ou nas memórias disponíveis.** Se o usuário já mencionou o contexto em turnos anteriores, use.
- **NÃO use jargão de marketing nas opções.** Ao invés de "Funnel de topo", use "Público que não conhece você ainda".
- **NÃO pergunte antes de ler o arquivo de referência correspondente.** A leitura vem primeiro, a qualificação depois — isso garante que as perguntas sejam relevantes.

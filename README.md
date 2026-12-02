# 6º Ano – English Practice with Pip 🦉

[🇵🇹 Português](#-português) · [🇬🇧 English](#-english)

Live app: **https://frostbite0010.github.io/english-practice/**

---

## 🇵🇹 Português

### O que é
Uma pequena app web para ajudar alunos do **6.º ano** a rever e treinar inglês para os testes. Segue as unidades do manual **Shining Lights Level 1** (Cambridge), usado na escola: Student's Book e Workbook.

Nasceu como um projeto de pai para filha. Foi pensada para crianças que precisam de mais tempo e de mais apoio: perguntas curtas, poucas opções, ajuda em português em todas as perguntas e muito incentivo. A Pip, uma coruja, acompanha o aluno do princípio ao fim. Na primeira vez, o aluno escolhe se a coruja é menina (a Pip) ou menino (o Pip); pode mudar no guarda-roupa.

### O que tem
- **Unidades 1 a 10** do Shining Lights Level 1. Cada unidade tem:
  - **Workbook**: vocabulário, gramática e leitura;
  - **Student's Book**: textos e exercícios do manual;
  - **Escrever**: textos curtos com dicas, banco de palavras, lista de verificação e um modelo. Um texto com todos os ✓ verdes dá 15 moedas, um jogo e conta para os **prémios de escrita** (boina, lápis de ouro, óculos dourados, cachecol ABC e troféu para o quarto), que não se compram;
  - **Final test**: 12 perguntas misturadas da unidade.
- **Vocabulary** (em cada unidade): aprende 8 palavras (ouve, vê e lê em português) e depois pratica: ouvir e escolher, o que quer dizer, e formar a palavra com letras.
- **Listening** (em cada unidade): uma conversa gravada entre a Pip e o Sam, uma raposa, sobre o tema da unidade, com perguntas como nos testes. Pode-se ouvir tudo ou só uma fala, ver o texto e a tradução, e ouvir outra vez a parte de cada pergunta. As vozes foram geradas com o modelo aberto Kokoro (inglês britânico) e estão na pasta `audio/`.
- **Tipos de pergunta**: escolha múltipla, escrever a palavra e pôr as palavras por ordem.
- **Ouvir**: o botão de altifalante lê as perguntas e os textos em inglês britânico.
- **Estrelas** (1 a 3) por cada parte e por cada unidade.
- **Desafios da Pip**: as perguntas que custaram voltam aqui até o aluno acertar duas vezes seguidas.
- **Jogos de prémio**: ao acabar uma parte com 2 ou 3 estrelas, a app sorteia um jogo — **Jogo da memória** (inglês ↔ português), **Rebenta os balões** ou **Roda da sorte**. Sem tempo e sem perder. Um jogo por parte por dia.
- **Guarda-roupa da Pip**: os jogos dão moedas (e 3 estrelas dão +2). Com as moedas o aluno compra roupas para a coruja (chapéus, capacete viking, máscara de herói, capa, mochila a jato…), com o nome em inglês e em português.
- **Unidades fechadas**: as unidades que a turma ainda não começou aparecem com um cadeado. Os pais abrem cada uma quando chegar a altura.
- **Área dos pais** (protegida por um código de 4 números):
  - progresso e percentagem de respostas certas à primeira;
  - as perguntas que custam mais;
  - histórico e textos escritos;
  - abrir e fechar unidades;
  - partilhar o relatório por WhatsApp ou email.
- **Dias seguidos**: conta os dias de estudo. Um escudo protege a sequência se falhar um dia; a cada 7 dias ganha um escudo e 5 moedas.
- **Quarto da Pip**: com as moedas compra-se mobília e decoração para o quarto (cama, estante, tapete, cortinas…), com o nome em inglês e em português, e quatro objetos especiais mais caros (aquário, consola, telescópio, piano).
- **Cartas**: pacotes de 3 cartas (15 moedas) com curiosidades sobre o Reino Unido e outros países de língua inglesa, em inglês com tradução e áudio. Há 29 cartas, algumas raras; uma repetida devolve 3 moedas.
- **Natal** (de 1 de dezembro a 6 de janeiro): luzes e neve no ecrã inicial (a neve pode ser desligada), gorro de Pai Natal na Pip, roupas e objetos de Natal para comprar (só nessa época; o que for comprado fica para sempre) e três cartas de Natal.
- **Sugestões**: com 50 moedas ou mais, o fim de cada atividade sugere coisas para comprar.
- **Medalhas**: 24 medalhas por objetivos (estrelas, conversas para ouvir, listas de palavras, desafios, dias seguidos, textos, jogos, roupas, quarto e cartas).
- **Funciona sem internet** depois de aberta uma vez (PWA). Pode ser instalada no tablet como uma app.

### Privacidade
Não há contas, publicidade nem recolha de dados. O progresso, as estrelas, o histórico e o código dos pais ficam **guardados apenas no próprio dispositivo** (localStorage). Nada é enviado para nenhum servidor.

### Instalar no tablet (Android / Family Link)
1. Se o Chrome da criança só permite sites aprovados, aprova o endereço na app Family Link → Controlos → Google Chrome → Sites aprovados.
2. Abre o endereço da app no Chrome do tablet.
3. Menu (⋮) → **Instalar app** (ou "Adicionar ao ecrã principal").
4. Abre a app uma vez com internet. A partir daí funciona sem internet.

### Atualizar
1. Substitui o `index.html` no repositório.
2. Muda o `VERSION` em `sw.js` (por exemplo, `ep-v34` → `ep-v35`).
3. O tablet recebe a versão nova da próxima vez que abrir a app com internet. O progresso não se perde.

### Ficheiros
| Ficheiro | Para que serve |
|---|---|
| `index.html` | A app inteira: conteúdo, desenhos, estilos e código |
| `sw.js` | Cache para funcionar sem internet |
| `audio/` | Conversas do Listening (2 versões por unidade: `-g` Pip menina, `-b` Pip menino) |
| `manifest.webmanifest` | Nome, ícones e cores da app instalada |
| `icons/` | Ícones da app |

### Acrescentar conteúdo
Todo o conteúdo está na lista `UNITS` dentro do `index.html`:
- cada unidade tem `sections`, e cada parte tem `qs` (perguntas);
- `locked:true` faz a unidade começar fechada.

O exemplo mais simples é uma pergunta de escolha múltipla:

```js
{q:'Yesterday I <span class="gap"></span> football.', pt:'Ontem joguei futebol.',
 o:['play','played','plays'], a:1, ex:'play → <b>played</b>.'}
```

### Nota
Este é um projeto pessoal e educativo, sem fins lucrativos. Não tem qualquer ligação à Cambridge University Press. Os exercícios foram escritos à mão para seguir os temas, o vocabulário e a gramática do manual. Os textos de leitura são versões curtas e simplificadas. *Shining Lights* é uma marca da Cambridge University Press.

---

## 🇬🇧 English

### What it is
A small web app to help **6th-grade** students (Portuguese school system, age 11–12) revise and practise English for their tests. It follows the units of the **Shining Lights Level 1** course (Cambridge) used at school: Student's Book and Workbook.

It started as a parent's project for his daughter. It is designed for children who need a bit more time and support: short questions, few options, a Portuguese hint on every question and lots of encouragement. Pip, an owl, keeps the student company along the way. On first use the student chooses whether Pip is a girl (*a Pip*) or a boy (*o Pip*); this can be changed in the wardrobe.

### Features
- **Units 1 to 10** of Shining Lights Level 1. Each unit has:
  - **Workbook**: vocabulary, grammar and reading;
  - **Student's Book**: texts and exercises from the course book;
  - **Writing**: short texts with sentence starters, a word bank, a checklist and a model answer. A text with every tick green gives 15 coins, a game and counts towards the **writing prizes** (beret, golden pencil, golden glasses, ABC scarf and a trophy for the room), which can't be bought;
  - **Final test**: 12 mixed questions from the unit.
- **Vocabulary** (in every unit): learn 8 words (hear, see and read the Portuguese), then practise: listen and choose, what does it mean, and build the word from letters.
- **Listening** (in every unit): a recorded conversation between Pip and Sam, a fox, about the unit topic, with test-style questions. Play it all or one line at a time, show the text and translation, and replay the part each question is about. Voices were generated with the open Kokoro model (British English) and live in `audio/`.
- **Question types**: multiple choice, type the answer and put the words in order.
- **Read aloud**: the speaker button reads questions and texts in British English.
- **Stars** (1 to 3) for each section and each unit.
- **Pip's Challenges** (*Desafios da Pip*): questions the student got wrong come back here until they are answered correctly twice in a row.
- **Reward games**: finishing a section with 2 or 3 stars unlocks a random game — **Memory match** (English ↔ Portuguese), **Balloon pop** or **Prize wheel**. No timers and no losing. One game per section per day.
- **Pip's wardrobe**: games earn coins (3 stars give +2 more). Coins buy clothes for Pip (hats, viking helmet, superhero mask, cape, jetpack…), each named in English and Portuguese.
- **Locked units**: units the class hasn't started yet show a padlock. Parents unlock each one when it's time.
- **Parents' area** (protected by a 4-digit PIN):
  - progress and first-try score;
  - the hardest questions;
  - history and written texts;
  - unlock and lock units;
  - share a report via WhatsApp or email.
- **Streak**: counts study days in a row. A shield saves the streak if one day is missed; every 7 days gives a shield and 5 coins.
- **Pip's room**: coins buy furniture and decoration for Pip's room (bed, bookcase, rug, curtains…), named in English and Portuguese, plus four expensive special items (fish tank, games console, telescope, piano).
- **Cards**: packs of 3 cards (15 coins) with facts about the UK and other English-speaking countries, in English with translation and audio. 29 cards, some rare; a duplicate gives 3 coins back.
- **Christmas** (1 December to 6 January): lights and snow on the home screen (snow can be switched off), a Santa hat on Pip, Christmas clothes and room items to buy (only in season; bought items stay forever) and three Christmas cards.
- **Suggestions**: with 50 coins or more, the end of each activity suggests things to buy.
- **Badges**: 24 badges for goals (stars, Listening, Vocabulary, challenges, streaks, writing, games, clothes, room and cards).
- **Works offline** once opened (PWA). It can be installed on a tablet like an app.

### Privacy
There are no accounts, no ads and no tracking. Progress, stars, history and the parents' PIN are **stored only on the device itself** (localStorage). Nothing is sent to any server.

### Install on a tablet (Android / Family Link)
1. If the child's Chrome only allows approved sites, approve the address in Family Link → Controls → Google Chrome → Approved sites.
2. Open the app address in Chrome on the tablet.
3. Menu (⋮) → **Install app** (or "Add to Home screen").
4. Open it once with internet. After that it works offline.

### Updating
1. Replace `index.html` in the repository.
2. Change `VERSION` in `sw.js` (for example, `ep-v34` → `ep-v35`).
3. The tablet gets the new version the next time the app is opened online. Progress is kept.

### Files
| File | Purpose |
|---|---|
| `index.html` | The whole app: content, drawings, styles and code |
| `sw.js` | Offline cache |
| `audio/` | Listening conversations (2 versions per unit: `-g` Pip as a girl, `-b` Pip as a boy) |
| `manifest.webmanifest` | Name, icons and colours of the installed app |
| `icons/` | App icons |

### Adding content
All content lives in the `UNITS` list inside `index.html`:
- each unit has `sections`, and each section has `qs` (questions);
- `locked:true` makes a unit start locked.

The simplest example is a multiple-choice question:

```js
{q:'Yesterday I <span class="gap"></span> football.', pt:'Ontem joguei futebol.',
 o:['play','played','plays'], a:1, ex:'play → <b>played</b>.'}
```

### Note
This is a personal, non-commercial educational project. It has no connection with Cambridge University Press. The exercises were written by hand to follow the topics, vocabulary and grammar of the course. Reading texts are short, simplified versions. *Shining Lights* is a trademark of Cambridge University Press.

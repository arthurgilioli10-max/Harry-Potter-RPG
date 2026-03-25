import type { Chapter, Enemy } from '../types';

const TROLL: Enemy = {
  name: 'Troll das Montanhas',
  emoji: '👹',
  hp: 120,
  maxHp: 120,
  attackMin: 15,
  attackMax: 30,
  weakness: 'wingardium_leviosa',
  description: 'Uma criatura enorme com um porrete de pedra. Ataca com força bruta.',
  reward: {
    hp: 20,
    housePoints: 15,
    potions: 1,
  },
};

const QUIRRELL_VOLDEMORT: Enemy = {
  name: 'Quirrell / Lorde Voldemort',
  emoji: '🐍',
  hp: 200,
  maxHp: 200,
  attackMin: 20,
  attackMax: 45,
  weakness: 'lumos_maxima',
  description: 'Professor Quirrell com o rosto de Voldemort na parte de trás do crânio. Seu toque queima como fogo.',
  reward: {
    hp: 50,
    housePoints: 50,
  },
};

export const CHAPTERS: Chapter[] = [
  {
    id: 1,
    title: 'O Menino que Sobreviveu',
    emoji: '⚡',
    type: 'narrative',
    narrative: `Eu acordo na minha cama minúscula dentro do armário embaixo da escada. O cheiro de bacon frito invade o espaço apertado enquanto ouço o Dudley Dursley bater os pés lá em cima, sacudindo a estrutura da casa inteira.

Meu nome é Harry Potter. Tenho onze anos, óculos remendados com fita adesiva e um cabelo que nunca obedece. Há uma cicatriz em forma de raio na minha testa — a Tia Petúnia diz que foi de um acidente de carro, o mesmo que matou meus pais.

Mas às vezes, quando estou dormindo, sonho com uma luz verde ofuscante e uma risada cortante que ecoa no escuro. E às vezes coisas estranhas acontecem ao meu redor — o cabelo da Tia Petúnia cresceu de volta após ela o cortar, eu apareci no telhado da escola sem saber como, a camiseta do Dudley encolheu sozinha enquanto ele me perseguia.

Hoje parece um dia normal. Mas algo no ar está diferente. Algo está prestes a mudar — eu apenas ainda não sei o quê.`,
    choices: [
      {
        id: 'wake_quietly',
        text: '📖 Sair do armário em silêncio e preparar o café da manhã da família',
        isCanonical: true,
        deviationIncrease: 0,
        consequence: 'Você age como sempre — invisible, obediente. Por ora.',
        housePointsEffect: 0,
      },
      {
        id: 'stay_dream',
        text: '💭 Ficar deitado pensando na luz verde dos seus sonhos',
        isCanonical: false,
        deviationIncrease: 5,
        consequence: 'Você sente que há algo especial em você — e dessa vez, não vai ignorar.',
        housePointsEffect: 0,
      },
    ],
  },
  {
    id: 2,
    title: 'O Vidro Desaparece',
    emoji: '🐍',
    type: 'choice',
    narrative: `No aniversário do Dudley, a família Dursley decide ir ao zoológico. Eu sou levado junto — não por bondade, mas porque a Sra. Figg, minha babá habitual, quebrou o pé.

No zoológico, enquanto o Dudley empurra meu rosto de encontro ao vidro da jaula da jiboia, algo incrível acontece: a cobra me olha. Não com o olhar vazio de um animal — ela me olha como se me entendesse.

Eu sussurro, sem pensar: "Deve ser entediante ficar aqui o dia todo enquanto as pessoas olham para você."

E a cobra assente com a cabeça. Ela está me respondendo.

O Dudley me empurra, querendo ver de perto. E então o vidro... desaparece. A cobra desliza para fora, passando por cima de mim como se eu não existisse, sussurrando algo que soa como "Obrigado, amigo."

O Tio Válter fica vermelho de raiva. O que eu faço agora?`,
    choices: [
      {
        id: 'pretend_nothing',
        text: '📖 Fingir que não sei o que aconteceu e me afastar discretamente',
        isCanonical: true,
        deviationIncrease: 0,
        consequence: 'Você age como sempre fez — nega o inexplicável. Mas a memória da cobra fica gravada.',
      },
      {
        id: 'talk_to_snake',
        text: '🐍 Tentar falar mais com a cobra antes que ela escape',
        isCanonical: false,
        deviationIncrease: 15,
        consequence: 'A cobra te conta sobre um lugar chamado Brasil. O Tio Válter te pega falando com ela — ele está furioso.',
        hpEffect: -5,
      },
      {
        id: 'claim_power',
        text: '⚡ Admitir para o Dudley que você fez isso de propósito',
        isCanonical: false,
        deviationIncrease: 20,
        consequence: 'O Dudley corre em pânico. O Tio Válter te tranca no armário por uma semana, mas você se sente, pela primeira vez, poderoso.',
        hpEffect: -10,
        housePointsEffect: 5,
      },
    ],
  },
  {
    id: 3,
    title: 'As Cartas do Ninguém',
    emoji: '✉️',
    type: 'choice',
    narrative: `Algo extraordinário começa a acontecer: cartas chegam à nossa casa. Endereçadas a mim — "Sr. H. Potter, O Armário Embaixo da Escada, 4 Privet Drive, Little Whinging, Surrey."

O Tio Válter as intercepta. Então chegam mais — dezenas, centenas. Elas começam a entrar pelas frestas da porta, pelo buraco da fechadura, pela chaminé. A casa inteira está coberta de envelopes cor-de-verde com o brasão de um castelo.

O Tio Válter enlouquece. Ele muda a família de hotel em hotel, tenta fugir das cartas. Por fim, acabamos numa rocha no meio do mar, numa cabana miserável.

À meia-noite — meu aniversário —, ouço passos pesados do lado de fora. Alguém está na porta. Alguém muito, muito grande.

Antes de a porta ser arrombada, tenho um segundo para pensar...`,
    choices: [
      {
        id: 'wait_door',
        text: '📖 Esperar com medo enquanto as batidas sacudem a porta',
        isCanonical: true,
        deviationIncrease: 0,
        consequence: 'O suspense é insuportável, mas você espera. A paciência tem seu preço — e sua recompensa.',
      },
      {
        id: 'open_letter',
        text: '✉️ Pegar uma das cartas escondidas e ler antes que a porta se abra',
        isCanonical: false,
        deviationIncrease: 10,
        consequence: 'Você lê: "Prezado Sr. Potter, Temos o prazer de informar que tem uma vaga na Escola de Magia e Bruxaria de Hogwarts..." Sua vida nunca mais será a mesma.',
        housePointsEffect: 5,
      },
      {
        id: 'open_door',
        text: '🚪 Abrir a porta você mesmo, antes que ela seja derrubada',
        isCanonical: false,
        deviationIncrease: 15,
        consequence: 'Você encontra um homem enorme com barba preta e um sorriso caloroso. Ele te olha com olhos pretos e brilhantes: "Agá, finalmente te encontrei, Harry."',
        housePointsEffect: 10,
      },
    ],
  },
  {
    id: 4,
    title: 'O Guardião das Chaves',
    emoji: '🗝️',
    type: 'narrative',
    narrative: `A porta voa de suas dobradiças.

No vão da entrada está o homem mais alto que já vi na minha vida. Ele tem quase duas vezes a altura de um homem normal e pelo menos cinco vezes a largura. Parece grande demais para ser real. Seus mãos são do tamanho de lixeiras e seus pés, nas botas de couro, parecem golfinhos bebê.

"Agá," diz ele com uma voz trovejante, curvando-se para entrar. "Há muito tempo, Harry."

Seu nome é Rubeus Hagrid — o Guardião das Chaves e dos Terrenos de Hogwarts.

Ele me entrega um bolo de aniversário amassado e me conta a verdade: meus pais não morreram num acidente de carro. Eles foram assassinados pelo bruxo mais poderoso e temível que o mundo mágico já conheceu — Lorde Voldemort. E eu sobrevivi. Fui eu quem o derrotei sendo apenas um bebê, sem saber como.

"És um bruxo, Harry," diz Hagrid, os olhos brilhando. "E tens lugar em Hogwarts esperando por ti."

O mundo como eu o conhecia acabou de mudar para sempre.`,
    choices: [
      {
        id: 'accept_hogwarts',
        text: '📖 Aceitar imediatamente — você sempre soube que era diferente',
        isCanonical: true,
        deviationIncrease: 0,
        consequence: 'Seu coração dispara. Hogwarts. Você vai para Hogwarts.',
      },
      {
        id: 'question_parents',
        text: '❓ Fazer perguntas sobre seus pais — quem eram eles realmente?',
        isCanonical: false,
        deviationIncrease: 8,
        consequence: 'Hagrid, com os olhos marejados, te conta que Lilian e James Potter eram dois dos melhores bruxos de sua geração. Bravos, leais e amados por todos.',
        housePointsEffect: 5,
      },
    ],
  },
  {
    id: 5,
    title: 'Beco Diagonal',
    emoji: '🏦',
    type: 'choice',
    narrative: `Hagrid me leva ao Beco Diagonal — um mundo escondido atrás de um pub chamado Caldeirão Fumarento, no coração de Londres.

Ruas e ruelas tortuosas cheias de lojas mágicas: varinhas, caldeirões, robes de bruxo, livros de feitiços, ingredientes para poções. Crianças com capas pretas. Adultos comprando dragões em miniatura. Um coruja branca me olha de uma gaiola e decide, naquele momento, que ela me pertence.

Hagrid me leva ao Gringotes, o banco dos bruxos — administrado por goblins. Entramos num cofre profundo, profundo nas entranhas da terra, onde encontro uma pilha de moedas de ouro, prata e bronze. A herança dos meus pais.

"Era tudo deles," diz Hagrid suavemente. "Agora é seu."

Depois de comprar todos os materiais escolares, nos deparamos com Draco Malfoy e sua mãe na loja de varinhas. Ele é loiro, pálido e arrogante. "Você vai ser Grifinória, aposto," ele diz desdenhosamente. "Espero que não."

Antes de entrar na Ollivanders para escolher minha varinha, preciso decidir algo...`,
    choices: [
      {
        id: 'ignore_malfoy',
        text: '📖 Ignorar Malfoy e entrar na Ollivanders',
        isCanonical: true,
        deviationIncrease: 0,
        consequence: 'Você encontra sua varinha — azevinho e fênix, 28cm. A varinha escolhe o bruxo.',
        unlocksItem: 'varinha_azevinho',
      },
      {
        id: 'confront_malfoy',
        text: '⚔️ Responder Malfoy com confiança: "Grifinória parece ótima para mim"',
        isCanonical: false,
        deviationIncrease: 12,
        consequence: 'Malfoy fica vermelho. Você ganhou um inimigo — mas também mostrou que não vai se dobrar.',
        housePointsEffect: 10,
        unlocksItem: 'varinha_azevinho',
      },
      {
        id: 'be_friendly',
        text: '🤝 Tentar ser amigável com Malfoy — talvez ele não seja tão ruim',
        isCanonical: false,
        deviationIncrease: 25,
        consequence: 'Malfoy aceita sua mão com surpresa. Uma amizade improvável começa — o que isso significa para o futuro?',
        housePointsEffect: -5,
        unlocksItem: 'varinha_azevinho',
      },
    ],
  },
  {
    id: 6,
    title: 'A Plataforma Nove e Três Quartos',
    emoji: '🚂',
    type: 'choice',
    narrative: `Primeiro de setembro. Estação King's Cross, Londres. Tenho minha passagem na mão: "Plataforma Nove e Três Quartos." Mas não existe Plataforma Nove e Três Quartos. Fico parado entre as plataformas 9 e 10, me sentindo completamente idiota.

Então ouço uma voz animada: "Percy, apresse-se!" Uma família inteira com cabelo vermelho chama-me atenção — seis filhos, uma mãe rechonchuda com ar bondoso. Uma das crianças passa direto pela parede sólida entre as plataformas 9 e 10... e desaparece.

"Com licença," digo à mulher. "Como faço isso?"

"Oh, é simples, querido," diz ela com um sorriso caloroso. "Você só precisa correr direto para a barreira entre as plataformas 9 e 10. Não pare e não tenha medo."

No trem, encontro um dos filhos ruivos — Ron Weasley. Ele não tem muito dinheiro para lanches, mas tem seis irmãos cheios de histórias. Então, no meio do corredor, uma garota de cabelos cacheados e dentes um pouco grandes aparece: "Tem alguém aqui? Estou procurando um sapo. Alguém perdeu um sapo?" Hermione Granger — e ela já sabe praticamente todos os feitiços do primeiro ano.`,
    choices: [
      {
        id: 'befriend_ron',
        text: '📖 Compartilhar seus lanches com Ron e desenvolver uma amizade',
        isCanonical: true,
        deviationIncrease: 0,
        consequence: 'Ron e você rapidamente se tornam melhores amigos. Hermione ainda acha vocês um pouco irritantes.',
      },
      {
        id: 'impress_hermione',
        text: '📚 Tentar impressionar Hermione com o que você já leu sobre magia',
        isCanonical: false,
        deviationIncrease: 15,
        consequence: 'Hermione fica surpresa — e um pouco competitiva. Mas você ganha a admiração dela mais cedo do que o esperado.',
        housePointsEffect: 5,
      },
      {
        id: 'explore_train',
        text: '🚂 Explorar o trem sozinho antes de se sentar com alguém',
        isCanonical: false,
        deviationIncrease: 10,
        consequence: 'Você descobre um compartimento vazio e tem um momento de paz — mas também de solidão. Os outros alunos já formaram grupos.',
      },
    ],
  },
  {
    id: 7,
    title: 'O Chapéu Seletor',
    emoji: '🎩',
    type: 'choice',
    narrative: `O Grande Salão de Hogwarts. Mil velas flutuando no teto. Fantasmas deslizando pelas paredes. Quatro mesas longas com estudantes em robes de cores diferentes. E no centro, um banco velho com um chapéu surrado em cima.

O Chapéu Seletor começa a cantar — uma música sobre as quatro casas: Grifinória (coragem), Sonserina (ambição), Lufa-Lufa (lealdade), Corvinal (sabedoria).

Um a um, os alunos da primeira turma se sentam no banco e colocam o chapéu.

Então: "Potter, Harry!"

O Grande Salão inteiro sussurra. Eu sinto todos os olhos em mim enquanto caminho para o banco e coloco o chapéu velho e surrado na cabeça.

O interior do chapéu escurece. E então ouço uma voz na minha cabeça: "Mmm, difícil. Muito difícil. Tens coragem — isso é certo — e uma mente não pequena, e há talento, ah sim — e uma sede de provar seu valor. Sonserina te ajudaria muito no caminho para a grandeza..."

Eu penso, com toda a força: "Não Sonserina, não Sonserina..."

"Ah, mas por quê não?" sussurra a voz do chapéu.`,
    choices: [
      {
        id: 'not_slytherin',
        text: '📖 Insistir: "Não Sonserina!" — e ser colocado em Grifinória',
        isCanonical: true,
        deviationIncrease: 0,
        consequence: 'GRIFINÓRIA! A mesa vermelha explode em aplausos. Ron e Hermione te acenam.',
        housePointsEffect: 10,
      },
      {
        id: 'accept_slytherin',
        text: '🐍 Aceitar a sugestão do chapéu e ir para Sonserina',
        isCanonical: false,
        deviationIncrease: 40,
        consequence: 'SONSERINA! A mesa verde aplaude friamente. Draco Malfoy sorri do seu lugar. Sua jornada tomou um rumo completamente inesperado.',
        housePointsEffect: 0,
      },
      {
        id: 'ask_ravenclaw',
        text: '📚 Pedir ao chapéu para considerar Corvinal em vez de qualquer outra',
        isCanonical: false,
        deviationIncrease: 25,
        consequence: 'CORVINAL! O chapéu detecta sua sede de conhecimento. Uma escolha sábia e incomum para o Menino que Sobreviveu.',
        housePointsEffect: 5,
      },
    ],
  },
  {
    id: 8,
    title: 'Primeiras Aulas',
    emoji: '📚',
    type: 'choice',
    narrative: `As aulas em Hogwarts são tudo que eu sempre sonhei — e muito mais.

Transformações com a Prof. McGonagall: transformamos palitos em agulhas (Hermione consegue na primeira tentativa, claro). Astronomia à meia-noite. Historia da Magia com o Fantasma do Prof. Binns — a aula mais entediante que já existiu.

E então: Poções com o Prof. Snape.

"Potter!" diz ele logo de início, com sua voz como veneno derramado. "Que obteria se adicionasse pó de asfódio a uma infusão de absinto?"

Eu não sei. Hermione levanta a mão — ele a ignora completamente.

"Não sei, senhor."

"Tsk, tsk. Fama claramente não é suficiente. Onde, Potter, você encontraria um Bezar?"

Depois da aula, Draco Malfoy me provoca no corredor. Ron fica vermelho de raiva. Neville derruba seu caldeirão pela terceira vez naquela semana. Hermione corrigi todos os nossos erros de gramática em magia — o que é irritante, mas ela nunca está errada.

Como eu lido com a hostilidade de Snape?`,
    choices: [
      {
        id: 'study_harder',
        text: '📖 Estudar mais e aparecer na próxima aula sabendo todas as respostas',
        isCanonical: true,
        deviationIncrease: 0,
        consequence: 'Na próxima aula, você responde uma pergunta corretamente. Snape parece levemente desapontado por não poder te humilhar.',
        housePointsEffect: 5,
      },
      {
        id: 'ask_hermione',
        text: '📚 Pedir ajuda a Hermione para estudar — ela claramente sabe tudo',
        isCanonical: false,
        deviationIncrease: 8,
        consequence: 'Hermione fica surpresa — e feliz. Ela passa horas te ensinando. Vocês começam a se entender melhor.',
        housePointsEffect: 10,
      },
      {
        id: 'confront_snape',
        text: '⚔️ Perguntar a Snape diretamente por que ele te trata assim',
        isCanonical: false,
        deviationIncrease: 20,
        consequence: 'Snape para. A sala fica em silêncio absoluto. Ele te fita com olhos negros e insondáveis: "Cuidado, Potter." Você perdeu 5 pontos para Grifinória. Mas ele nunca mais te humilhou em público.',
        housePointsEffect: -5,
      },
    ],
  },
  {
    id: 9,
    title: 'Aula de Voo',
    emoji: '🧹',
    type: 'choice',
    narrative: `Hoje é nossa primeira aula de voo com a Madame Hooch. As vassouras estão alinhadas na grama úmida. "Estiquem a mão direita sobre sua vassoura e digam: Acima!"

A maioria dos alunos luta — a vassoura do Neville salta e cai. Mas a minha sobe certinha para minha mão, como se sempre soubesse que pertencia a mim.

Então Malfoy pega o Remembral de Neville — uma pequena bola de vidro — e voa para longe com ela. A Madame Hooch foi buscar o Neville, que caiu e quebrou o pulso.

Eu pego minha vassoura e decolo atrás de Malfoy.

"Potter!" grita Hermione de baixo. "Você vai ser expulso!"

Mas já estou no ar — e descobri minha coisa favorita no mundo. Voar. É como se eu sempre tivesse nascido para isso.

Malfoy joga o Remembral para longe. Eu mergulho em picada a quarenta metros de altura — o vento uivando nos ouvidos — e pego o Remembral a um metro do chão.

A Prof. McGonagall me chama na hora...`,
    choices: [
      {
        id: 'join_quidditch',
        text: '📖 Ser recrutado para o time de Quadribol da Grifinória como Apanhador',
        isCanonical: true,
        deviationIncrease: 0,
        consequence: 'A Prof. McGonagall te recruta para o time. Você recebe uma Nimbus 2000 — a melhor vassoura do mercado.',
        unlocksItem: 'nimbus_2000',
        housePointsEffect: 15,
      },
      {
        id: 'return_remembral',
        text: '🏅 Devolver o Remembral ao Neville e ir buscar a Madame Hooch',
        isCanonical: false,
        deviationIncrease: 15,
        consequence: 'Neville fica emocionado. A Prof. McGonagall te elogia pela maturidade — mas não te recruta para o Quadribol ainda.',
        housePointsEffect: 10,
      },
      {
        id: 'challenge_malfoy',
        text: '🌙 Aceitar o desafio de Malfoy para um duelo à meia-noite',
        isCanonical: false,
        deviationIncrease: 30,
        consequence: 'Malfoy não aparece, mas você e Ron quase são pegos fora de hora pela Sra. Norris, o gato de Filch. Ficam de castigo.',
        hpEffect: -5,
        housePointsEffect: -10,
      },
    ],
  },
  {
    id: 10,
    title: 'Dia das Bruxas — O Troll',
    emoji: '👹',
    type: 'combat',
    narrative: `No banquete de Dia das Bruxas, o Prof. Quirrell irrompe pelo Grande Salão, o turbante tremendo, com um ar de desespero absoluto: "Troll! Troll no calabouço! Só queria avisar todo mundo que há um troll no calabouço..." E desmaia.

O caos se instala. Enquanto os alunos são conduzidos de volta aos dormitórios, Ron me diz que Hermione não sabe sobre o troll — ela estava no banheiro, chorando depois que ele disse que era irritante demais.

Viramos na direção contrária — vamos alertar Hermione.

Encontramos o troll no corredor do banheiro das meninas. Quatro metros de altura. Pele cinza com verruga. Um porrete de pedra. E ele acabou de ouvir Hermione gritar dentro do banheiro.

Você aprende sua primeira magia ofensiva: Wingardium Leviosa!

Está na hora de lutar.

⚔️ COMBATE: Troll das Montanhas`,
    enemy: TROLL,
    spellLearned: ['wingardium_leviosa'],
  },
  {
    id: 11,
    title: 'Quadribol — Primeiro Jogo',
    emoji: '🧹',
    type: 'minigame',
    narrative: `O estádio de Quadribol está lotado. Trezentos estudantes nas arquibancadas, bandeiras de todas as casas. O comentarista Lee Jordan narra com entusiasmo excessivo.

Você é o Apanhador da Grifinória. Sua missão: encontrar e pegar o Pomo de Ouro antes do Apanhador de Sonserina, Marcus Flint.

No início do jogo, você nota o Prof. Quirrell nas arquibancadas — e sua vassoura começa a tremer estranhamente...

Tome decisões rápidas para sobreviver ao jogo!`,
    quidditchDecisions: [
      {
        situation: 'Uma Bludger velozes se aproxima pela direita enquanto você segue o Pomo!',
        options: [
          {
            text: '↙️ Virar à esquerda abruptamente',
            isCorrect: true,
            housePointsEffect: 5,
            deviationIncrease: 0,
          },
          {
            text: '⬆️ Subir em altitude máxima',
            isCorrect: false,
            housePointsEffect: -5,
            deviationIncrease: 5,
          },
          {
            text: '🛑 Parar abruptamente',
            isCorrect: false,
            housePointsEffect: -10,
            deviationIncrease: 0,
          },
        ],
      },
      {
        situation: 'Sua vassoura começa a tremer! Quirrell está sussurrando um feitiço...',
        options: [
          {
            text: '🔥 Hermione acende fogo no manto de Quirrell para distraí-lo',
            isCorrect: true,
            housePointsEffect: 15,
            deviationIncrease: 0,
          },
          {
            text: '💪 Segurar firme e resistir ao feitiço sozinho',
            isCorrect: false,
            housePointsEffect: -5,
            deviationIncrease: 10,
          },
        ],
      },
      {
        situation: 'O Pomo de Ouro aparece — próximo ao chão, do lado de Sonserina!',
        options: [
          {
            text: '🏅 Mergulhar em picada em direção ao chão sem hesitar',
            isCorrect: true,
            housePointsEffect: 20,
            deviationIncrease: 0,
          },
          {
            text: '👀 Observar primeiro se é real ou uma armadilha',
            isCorrect: false,
            housePointsEffect: 5,
            deviationIncrease: 0,
          },
          {
            text: '📢 Gritar para o time que você viu o Pomo',
            isCorrect: false,
            housePointsEffect: -10,
            deviationIncrease: 5,
          },
        ],
      },
    ],
  },
  {
    id: 12,
    title: 'O Espelho de Ojesed',
    emoji: '🪞',
    type: 'choice',
    narrative: `A biblioteca está cheia de armadilhas estranhas à noite. Eu, Ron e Hermione estávamos tentando fugir de Filch quando descobrimos uma sala trancada com uma porta entreaberta.

Dentro: um espelho enorme em moldura dourada. A inscrição na parte superior: "OJESED STRA EHRU OHT UB CAFRU OHT ON WOHSI."

Quando olho para o espelho, vejo algo que me tira o fôlego: uma família. Minha família. Minha mãe — de olhos verdes como os meus — sorri para mim. Meu pai com cabelo bagunçado e óculos. Avós, tias, tios que nunca conheci. Todos juntos, felizes, acenando para mim.

Eu não consigo me afastar. Fico ali por horas.

Ron olha e vê a si mesmo como capitão do time de Quadribol, segurando a taça. "O que você vê?" ele me pergunta.

A frase no espelho: "I show not your face but your heart's desire." — O Espelho dos Desejos.

Dumbledore aparece atrás de mim: "O espelho será movido para um lugar mais seguro. Ele não dará nem conhecimento nem verdade. Homens definharam diante dele. Você entende por quê?"`,
    choices: [
      {
        id: 'accept_wisdom',
        text: '📖 Aceitar a sabedoria de Dumbledore e se afastar do espelho',
        isCanonical: true,
        deviationIncrease: 0,
        consequence: 'Você aceita. É doloroso. Mas Dumbledore está certo — viver nos desejos não é viver de verdade.',
        housePointsEffect: 5,
      },
      {
        id: 'ask_parents',
        text: '❓ Perguntar a Dumbledore o que ele vê quando olha para o espelho',
        isCanonical: false,
        deviationIncrease: 10,
        consequence: 'Dumbledore sorri com um brilho nos olhos azuis: "Meias. Eu nunca tenho meias suficientes." Você ri pela primeira vez em semanas. É uma mentira gentil — mas aproxima vocês.',
        housePointsEffect: 10,
      },
      {
        id: 'memorize_faces',
        text: '💭 Passar mais um tempo memorizando os rostos dos seus pais antes de sair',
        isCanonical: false,
        deviationIncrease: 20,
        consequence: 'Você grava cada detalhe: a cor dos olhos da sua mãe, o sorriso do seu pai. Dumbledore espera pacientemente. "Eles ficariam orgulhosos de você," ele diz suavemente.',
        housePointsEffect: 5,
        magicEffect: 5,
      },
    ],
  },
  {
    id: 13,
    title: 'Nicolas Flamel',
    emoji: '🔍',
    type: 'choice',
    narrative: `Há semanas Ron, Hermione e eu tentamos descobrir o que o cachorro de três cabeças — Fofo — está guardando no terceiro andar. A pista que Hagrid deixou escapar: "Nunca tentaria roubar algo do Gringotes... posso pensar em apenas um lugar mais seguro, e é ele que está guardando."

Na biblioteca, Hermione finalmente encontra a resposta escondida num livro velho chamado 'Grande Feiticeiros do Século XX': Nicolas Flamel — o único fabricante conhecido da Pedra Filosofal, que transforma metal em ouro e produz o Elixir da Vida, que torna o bebedor imortal.

"Então o que Fofo está guardando," eu digo lentamente, "é a Pedra Filosofal. E alguém está tentando roubar."

Neste momento, Snape se aproxima pela biblioteca. Ele nos observa com seus olhos negros.

Precisamos encontrar mais informações — mas como?`,
    choices: [
      {
        id: 'research_library',
        text: '📖 Continuar pesquisando na biblioteca com cuidado',
        isCanonical: true,
        deviationIncrease: 0,
        consequence: 'Você encontra referências sobre as proteções — o que vem a ser crucial depois.',
        housePointsEffect: 5,
        unlocksItem: 'anotacoes_pedra',
      },
      {
        id: 'ask_hagrid',
        text: '🍵 Ir até Hagrid para perguntar mais sobre a Pedra',
        isCanonical: false,
        deviationIncrease: 12,
        consequence: 'Hagrid, tomando chá, acidentalmente revela que Fofo adormece com música. Informação valiosa para o futuro.',
        housePointsEffect: 5,
        unlocksItem: 'musica_fofo',
      },
      {
        id: 'confront_snape',
        text: '⚠️ Tentar seguir Snape para descobrir o que ele sabe',
        isCanonical: false,
        deviationIncrease: 22,
        consequence: 'Você o segue para uma sala vazia e ouve Snape ameaçando alguém com sua voz fria: "Você quer que sua preciosidade seja levada por outra pessoa?" A quem ele estava falando?',
        housePointsEffect: 0,
        unlocksItem: 'segredo_snape',
      },
    ],
  },
  {
    id: 14,
    title: 'Floresta Proibida',
    emoji: '🌲',
    type: 'choice',
    narrative: `Castigo. Você, Ron, Hermione e Draco foram pegos fora de hora — agora como punição, vocês e Hagrid patrulham a Floresta Proibida à noite.

A missão: encontrar um unicórnio ferido. Algo está atacando unicórnios na floresta.

No meio da escuridão entre as árvores, encontro rastros de sangue prateado — sangue de unicórnio. E então Hagrid nos divide em grupos. Eu fico com Malfoy e o centauro Firenze.

Então vemos: uma figura encapuzada ajoelhada sobre um unicórnio morto, bebendo seu sangue prateado.

A figura levanta a cabeça e me olha. Sinto dor aguda na minha cicatriz. Malfoy grita e foge. A figura se levanta e avança em minha direção —

Firenze surge e me leva em seus flancos. Enquanto galopamos, ele me fala algo que muda tudo: "A Pedra Filosofal... um servo do Lorde das Trevas espera que ela o restaure. O unicórnio morto dá a ele vida suficiente para esperar... por ela."

Voltando ao castelo, tenho uma decisão crucial:`,
    choices: [
      {
        id: 'tell_dumbledore',
        text: '📖 Tentar falar com Dumbledore sobre o que viu',
        isCanonical: true,
        deviationIncrease: 0,
        consequence: 'Dumbledore não está em Hogwarts. Ele foi a Londres a pedido do Ministério — uma armadilha, você percebe.',
        housePointsEffect: 5,
      },
      {
        id: 'tell_mcgonagall',
        text: '🎓 Contar tudo para a Prof. McGonagall imediatamente',
        isCanonical: false,
        deviationIncrease: 15,
        consequence: 'McGonagall ouve com atenção e expressa preocupação genuína. Ela promete investigar — mas as proteções já estão sendo rompidas.',
        housePointsEffect: 5,
      },
      {
        id: 'act_alone',
        text: '⚡ Decidir com Ron e Hermione investigar vocês mesmos',
        isCanonical: false,
        deviationIncrease: 25,
        consequence: 'Os três traçam um plano. Se os professores não vão proteger a Pedra, vocês vão. Esta decisão acelerará tudo.',
        housePointsEffect: 10,
        magicEffect: 10,
      },
    ],
  },
  {
    id: 15,
    title: 'O Corredor do Terceiro Andar',
    emoji: '🐕',
    type: 'choice',
    narrative: `A Pedra está em perigo. Visto as evidências:
— Alguém já tentou roubar a Pedra do Gringotes no mesmo dia em que Hagrid a retirou.
— Alguém libera um troll na véspera de Dia das Bruxas como distração.
— Snape parece saber sobre os desafios.
— A figura na floresta está cada vez mais forte.

Essa noite é a noite. Eu tenho certeza.

Com minha Capa de Invisibilidade, levo Ron e Hermione até o terceiro andar. A porta para o corredor onde Fofo dorme está entreaberta — alguém já passou por lá.

Fofo está dormindo ao som de uma harpa encantada que está perdendo o vento. Embaixo da pata enorme do cachorro, uma alçapão. Os três trocamos olhares.

Lá embaixo estão os desafios que os professores criaram para proteger a Pedra. Lá embaixo pode estar Snape — ou pior.`,
    choices: [
      {
        id: 'go_down',
        text: '📖 Descer pela alçapão imediatamente — não há tempo a perder',
        isCanonical: true,
        deviationIncrease: 0,
        consequence: 'Você desce primeiro. O escuro te engole. A aventura começa de verdade.',
      },
      {
        id: 'let_hermione_lead',
        text: '📚 Deixar Hermione avaliar os desafios antes de descer',
        isCanonical: false,
        deviationIncrease: 15,
        consequence: 'Hermione identifica previamente as plantas Tentáculo Diabólico na câmara abaixo — vocês chegam preparados.',
        housePointsEffect: 10,
        magicEffect: 5,
      },
      {
        id: 'send_owl',
        text: '🦉 Enviar uma coruja para Dumbledore antes de descer',
        isCanonical: false,
        deviationIncrease: 10,
        consequence: 'Você manda uma mensagem rápida com Édipo. Dumbledore pode chegar tarde demais — mas pelo menos ele sabe.',
        housePointsEffect: 5,
      },
    ],
  },
  {
    id: 16,
    title: 'Os Desafios Finais',
    emoji: '🔥',
    type: 'narrative',
    narrative: `Os desafios se sucedem um atrás do outro:

🌿 TENTÁCULO DIABÓLICO — A planta que tenta nos aprisionar. Hermione a domina com fogo, libertando Ron e você.

🐦 PÁSSAROS COM CHAVES — Centenas de chaves voadoras. Você, em sua vassoura, persegue a chave certa para a porta seguinte. Seus instintos de Apanhador salvam todos.

♟️ XADREZ MÁGICO — O xadrez humano de Ron. Cada peça de mármore do tamanho de um cavalo. Ron, como o cavaleiro, sacrifica a si mesmo no jogo para dar a Harry o caminho livre. "Você segue em frente," ele diz, antes de ser derrubado. "Xeque-mate."

Você aprende todos os feitiços que os professores usaram nas proteções.

🧪 LÓGICA DAS POÇÕES — A sala das chamas roxas. Hermione resolve o enigma das poções. Uma poção avança. A outra retorna. Apenas uma pessoa pode avançar.

"Isso está além da magia," diz Hermione com voz firme. "É lógica." Ela resolve o enigma. "Você segue em frente. Eu volto para buscar Ron."

Você bebe a poção que avança sozinho para a câmara final.`,
    spellLearned: ['expelliarmus', 'stupefy', 'protego', 'petrificus_totalus', 'lumos_maxima'],
    choices: [
      {
        id: 'enter_chamber',
        text: '⚔️ Entrar na câmara final',
        isCanonical: true,
        deviationIncrease: 0,
        consequence: 'Você avança. Há alguém esperando na câmara final.',
      },
    ],
  },
  {
    id: 17,
    title: 'O Homem de Duas Faces',
    emoji: '🐍',
    type: 'combat',
    narrative: `Não é Snape que está na câmara final.

É o Prof. Quirrell.

Ele está diante do Espelho de Ojesed — o espelho que Dumbledore trouxe para cá como proteção final.

"Eu," diz Quirrell com uma voz suave e fria, muito diferente do gaguejar que conhecemos. "Sempre eu."

Você começa a entender. O troll do Dia das Bruxas — foi Quirrell. Ele tentou te derrubar da vassoura no jogo de Quadribol. Ele foi o que ameaçou alguém numa sala vazia — estava falando consigo mesmo. E a figura na floresta, bebendo sangue de unicórnio...

"Mestre," chama Quirrell, "venha para fora. Há um trabalho a ser feito."

Quirrell desembrulha o turbante do crânio. No lugar da parte traseira da cabeça, há um rosto — pálido como tiza, olhos vermelhos, nariz achatado como uma cobra.

"Harry Potter," diz a voz de Voldemort. "Nós nos encontramos novamente."

A batalha final começa.

⚔️ COMBATE FINAL: Quirrell / Lorde Voldemort`,
    enemy: QUIRRELL_VOLDEMORT,
  },
  {
    id: 18,
    title: 'Desfecho',
    emoji: '🏆',
    type: 'ending',
    narrative: `Você acorda na Ala Hospitalar de Hogwarts.

Madame Pomfrey está ao seu lado. Dumbledore está sentado numa cadeira perto da sua cama, os olhos azuis brilhando com uma expressão entre o orgulho e o alívio.

"Como... como me salvei?" você pergunta.

"Sua mãe morreu para te salvar," diz Dumbledore suavemente. "Isso deixou em você uma marca que Quirrell, cheio do ódio de Voldemort, não conseguia tocar sem queimar. O amor, Harry. O amor te protegeu."

A Pedra Filosofal foi destruída. Voldemort fugiu — mas não está morto. Flamel e sua esposa aceitaram a morte com serenidade.

E então começa a cerimônia de fim de ano.

"Antes de distribuirmos os pontos finais," diz Dumbledore do alto do pódio, "quero fazer algumas concessões de última hora."`,
    choices: [
      {
        id: 'canonical_ending',
        text: '🏆 Receber os pontos e celebrar com a Grifinória',
        isCanonical: true,
        deviationIncrease: 0,
        consequence: 'A Grifinória vence a Taça das Casas. Ron, Hermione e você partem de trem para o verão — amigos para sempre.',
      },
    ],
  },
];

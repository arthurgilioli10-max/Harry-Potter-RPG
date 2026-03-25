const API_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY;

export interface NarrativeRequest {
  chapterNumber: number;
  chapterSituation: string;
  canonicalChoice: string;
  alternativeChoice: string;
  deviationHistory: string[];
}

export async function generateNarrative(req: NarrativeRequest): Promise<string> {
  if (!API_KEY) {
    return getFallbackNarrative(req.chapterNumber, req.alternativeChoice);
  }

  const historyText =
    req.deviationHistory.length > 0
      ? `Escolhas alternativas anteriores: ${req.deviationHistory.slice(-3).join('; ')}.`
      : 'Sem escolhas alternativas anteriores.';

  const prompt = `Você é o narrador do universo de Harry Potter. O jogador está no Capítulo ${req.chapterNumber} — ${req.chapterSituation}. Ele escolheu "${req.alternativeChoice}" em vez de "${req.canonicalChoice}". Narre em 3 parágrafos, em primeira pessoa (Harry), o que aconteceria, mantendo coerência com as leis mágicas do universo. ${historyText} Termine com uma consequência que afetará o próximo capítulo. Escreva em português do Brasil, de forma imersiva e dramática.`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': API_KEY,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 600,
        messages: [{ role: 'user', content: prompt }],
      }),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    return data.content[0]?.text ?? getFallbackNarrative(req.chapterNumber, req.alternativeChoice);
  } catch {
    return getFallbackNarrative(req.chapterNumber, req.alternativeChoice);
  }
}

const FALLBACKS: Record<number, Record<string, string>> = {
  2: {
    talk_to_snake: `Eu me aproximo da cobra enquanto ela começa a deslizar para fora do vidro quebrado. "Para onde você vai?" sussurro. Ela para e me olha com seus olhos dourados e fendidos: "Para o Brasil, onde é verão o ano todo." Posso ouvi-la claramente — como se estivesse falando português.

Então sinto uma mão pesada no meu ombro. O Tio Válter está vermelho como uma beterraba. "Você — estava — falando — com — aquela — cobra?" ele articula, cada palavra carregada de fúria.

No caminho de volta para casa, ele não diz uma palavra sequer. Mas os seus olhos no espelho retrovisor me dizem tudo: ele tem medo de mim. E essa descoberta me enche de uma sensação estranha — não é poder, exatamente. É o início de algo.`,
    claim_power: `"Fui eu," digo com uma voz que surpreende até a mim mesmo — firme, calma, sem arrependimento. "Eu fiz o vidro desaparecer."

O Dudley engasga. O Tio Válter vira na minha direção com uma expressão que jamais vi nele — não apenas raiva, mas algo próximo do terror. "O quê?" ele sussurra.

Não sei de onde veio essa coragem. Talvez da cobra, que me olhou como um igual. Talvez de anos de injustiça acumulada. Mas naquele momento, algo mudou em mim — e no equilíbrio de poder daquela família. O Tio Válter me tranca no armário, mas pela primeira vez na minha vida, sou eu quem está sorrindo no escuro.`,
  },
  5: {
    confront_malfoy: `"Grifinória parece ótima para mim," digo, olhando diretamente nos olhos cinza-frios de Malfoy. Não vacilo. Não desvio o olhar.

Ele fica vermelho. Sua mãe coloca uma mão no seu ombro, mas ele se afasta dela. "Você vai se arrepender disso, Potter," ele diz com a voz mais controlada do que o rosto sugere.

"Provavelmente," concordo, e entro na Ollivanders. Por trás de mim, ouço a Sra. Malfoy arrastar Draco embora. Mas a última coisa que vejo no reflexo da vitrine é o olhar de Draco — não só raiva. Algo mais complexo. Como se ninguém nunca tivesse respondido a ele assim antes.`,
    be_friendly: `"Você sabe," digo, tentando uma abordagem diferente, "talvez a casa não importe tanto assim." Malfoy me olha como se eu tivesse dito algo em outra língua.

Mas ele aceita minha mão. Brevemente, hesitantemente — mas aceita. "Draco Malfoy," diz ele, como se ainda não tivesse decidido se isso é um erro.

Sua mãe nos observa com uma expressão impossível de ler. No caminho para a Ollivanders, Draco anda ao meu lado, quieto. "Meu pai vai achar isso... incomum," ele diz finalmente. Não é uma ameaça. É quase um aviso. E começou aqui — uma fissura minúscula no destino que todos esperavam para mim.`,
  },
  7: {
    accept_slytherin: `O Grande Salão fica em silêncio absoluto por um segundo eterno. "SONSERINA!" grita o chapéu.

Não é o silêncio que me paralisa — são os rostos. Ron de boca aberta. Hermione com os olhos arregalados. E do outro lado do salão, Draco Malfoy, levantando da mesa verde com um sorriso lento e genuíno.

Eu caminho para a mesa de Sonserina com as pernas de chumbo. As palmas frias e educadas que me recebem são tão diferentes do calor vermelho e dourado que eu esperava. Mas quando Malfoy me alcança e me estende a mão: "Bem-vindo ao lado certo, Potter" — algo em mim decide que vai fazer o que sempre fez: sobreviver. E talvez, desta vez, transformar o impossível em algo novo.`,
    ask_ravenclaw: `"...Corvinal!" anuncia o chapéu, com algo que soa quase como surpresa.

A mesa azul e bronze explode em aplausos. Eu caminho em direção a ela num estado de leve atordoamento. Uma garota de cabelos lisos e ar distante me sorri — "Bem-vindo. Sou Cho Chang." — e me faz sentar ao seu lado.

Do outro lado do salão, vejo Ron com um ar um pouco decepcionado, mas ele levanta o polegar para mim. Hermione me olha com algo que poderia ser aprovação ou inveja — difícil dizer com Hermione. Mas sinto, pela primeira vez, que aqui posso ser mais do que o "Menino que Sobreviveu". Aqui posso ser simplesmente Harry, o estudante.`,
  },
};

function getFallbackNarrative(chapterNumber: number, choiceId: string): string {
  const chapter = FALLBACKS[chapterNumber];
  if (chapter && chapter[choiceId]) return chapter[choiceId];

  return `Você escolhe um caminho diferente — e o universo se ajusta ao redor dessa decisão.

As consequências dessa escolha não são imediatas, mas você sente o peso delas como algo físico: uma mudança de direção numa corrente d'água que eventualmente alcançará o oceano de um jeito diferente.

Os outros ao seu redor reagem com surpresa — você não era esperado fazer isso. Mas talvez seja exatamente isso que torna Harry Potter diferente: a capacidade de surpreender até mesmo o próprio destino. O que vem agora é incerto — mas definitivamente seu.`;
}

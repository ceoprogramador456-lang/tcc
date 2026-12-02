import type { TagColor } from '../../components/ui/Tag';

export interface Review {
  id: string;
  name: string;
  handle: string;
  /** Cargo e cidade, exibidos abaixo do nome. */
  role: string;
  quote: string;
  /** Cor do avatar de iniciais (par fundo + texto do design system). */
  color: TagColor;
}

/**
 * AVALIAÇÕES DE EXEMPLO.
 *
 * Nomes, cargos e frases abaixo são fictícios, escritos para demonstrar a página. Antes de
 * publicar, troque por avaliações reais (com autorização de quem as escreveu) e remova o aviso
 * "Avaliações de exemplo" de `pages/ShowcasePage.tsx`.
 */
export const REVIEWS: Review[] = [
  {
    id: 'r1',
    name: 'Helena Prado',
    handle: '@helena.prado',
    role: 'Gestora de operações · Campinas',
    quote: 'Agora vejo logo de manhã quais pontos ficaram sem leitura. Antes, eu descobria no fim do mês.',
    color: 'blue',
  },
  {
    id: 'r2',
    name: 'Rafael Duarte',
    handle: '@rafael.duarte',
    role: 'Técnico mecânico · Curitiba',
    quote: 'O cadastro de equipamento por setor deixou claro onde cada sensor está instalado.',
    color: 'green',
  },
  {
    id: 'r3',
    name: 'Marina Costa',
    handle: '@marina.costa',
    role: 'Administradora da plataforma · Recife',
    quote: 'Cada empresa enxerga só os próprios dados. Isso nos deu segurança para convidar mais clientes.',
    color: 'purple',
  },
  {
    id: 'r4',
    name: 'Tiago Nogueira',
    handle: '@tiago.nogueira',
    role: 'Eletricista · Belo Horizonte',
    quote: 'Consigo conferir se o dispositivo está comunicando sem precisar ir até o quadro.',
    color: 'orange',
  },
  {
    id: 'r5',
    name: 'Luciana Ferraz',
    handle: '@luciana.ferraz',
    role: 'Coordenadora de manutenção · Porto Alegre',
    quote: 'A vazão em L/min e o volume em litros ficam separados. Acabou a confusão entre os dois.',
    color: 'turquoise',
  },
  {
    id: 'r6',
    name: 'Bruno Albuquerque',
    handle: '@bruno.albuquerque',
    role: 'Gestor industrial · Fortaleza',
    quote: 'A tela de visão geral responde o que eu preciso saber em poucos segundos.',
    color: 'blue',
  },
  {
    id: 'r7',
    name: 'Camila Teixeira',
    handle: '@camila.teixeira',
    role: 'Analista de processos · São Paulo',
    quote: 'Gostei de o sistema não tratar “sem leitura” como consumo zero. É honesto com os dados.',
    color: 'yellow',
  },
  {
    id: 'r8',
    name: 'Diego Ramalho',
    handle: '@diego.ramalho',
    role: 'Técnico de campo · Goiânia',
    quote: 'No celular o menu abre fácil e o tema escuro ajuda muito dentro da casa de bombas.',
    color: 'green',
  },
  {
    id: 'r9',
    name: 'Patrícia Lemos',
    handle: '@patricia.lemos',
    role: 'Supervisora de utilidades · Salvador',
    quote: 'O feed de atividades mostra leituras e manutenções juntas. Dá para entender o dia de uma vez.',
    color: 'purple',
  },
  {
    id: 'r10',
    name: 'Eduardo Maia',
    handle: '@eduardo.maia',
    role: 'Gestor de TI · Florianópolis',
    quote: 'O token do dispositivo aparece uma única vez. Gostei dessa preocupação com segurança.',
    color: 'orange',
  },
  {
    id: 'r11',
    name: 'Renata Quintela',
    handle: '@renata.quintela',
    role: 'Engenheira ambiental · Manaus',
    quote: 'Os setores organizados por área facilitam apresentar o consumo para a diretoria.',
    color: 'turquoise',
  },
  {
    id: 'r12',
    name: 'Fábio Siqueira',
    handle: '@fabio.siqueira',
    role: 'Técnico mecânico · Vitória',
    quote: 'Habilitar e desabilitar um sensor é simples, e o estado de comunicação aparece à parte.',
    color: 'blue',
  },
  {
    id: 'r13',
    name: 'Aline Barros',
    handle: '@aline.barros',
    role: 'Gestora de operações · Belém',
    quote: 'Equipe pequena, muita coisa para acompanhar. O painel nos poupou várias planilhas.',
    color: 'yellow',
  },
];

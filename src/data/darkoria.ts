export const GAME_URL = 'https://darkoria-rpg.vercel.app/';
export const INSTAGRAM_URL = 'https://www.instagram.com/darkoria.rpg/';
export const INSTAGRAM_HANDLE = '@darkoria.rpg';
export const ITCH_URL = 'https://darkoria.itch.io/';
export const TIKTOK_URL = 'https://www.tiktok.com/@darkoria.rpg';
export const YOUTUBE_URL = 'https://www.youtube.com/@darkoriarpg';
export const YOUTUBE_HANDLE = '@darkoriarpg';
export const GAMEJOLT_URL = 'https://gamejolt.com/games/darkoria/1139830';
export const INDIEDB_URL =
  'https://www.indiedb.com/games/darkoria-a-lenda-dos-5-dragoes';
export const IGDB_URL =
  'https://www.igdb.com/games/darkoria-a-lenda-dos-5-dragoes';
export const VIDEO_60S_URL = 'https://www.instagram.com/reel/DhgFZa2Pa3l/';
export const VIDEO_60S_EMBED_URL =
  'https://www.instagram.com/reel/DhgFZa2Pa3l/embed';

export const HERO_KEY_ART = '/src/assets/images/hero_darkoria_dragon_1797327957640.webp';
export const ANCIENT_WAR_ART = '/src/assets/images/scene_ancient_war_1797328457751.webp';
export const AZRAK_BOSS_ART = '/src/assets/images/boss_azrak_devourer_1797328457425.webp';
export const WORLD_ATLAS_ART = '/src/assets/images/world_darkoria_atlas_1797328457408.webp';

export type DragonId = 'ignar' | 'glacius' | 'noxar' | 'sylvara' | 'aetherion';
export type HeroId = 'kael' | 'morvan' | 'lunara' | 'ryker' | 'theron';
export type PageView =
  | { kind: 'home' }
  | { kind: 'dragon'; id: DragonId }
  | { kind: 'hero'; id: HeroId }
  | { kind: 'map' }
  | { kind: 'timeline' }
  | { kind: 'hub'; tab: 'noticias' | 'comunidade' | 'versoes' }
  | { kind: 'whitepaper' }
  | { kind: 'privacy' }
  | { kind: 'terms' }
  | { kind: 'support' }
  | { kind: 'delete-account' };

export interface DragonAbility {
  name: string;
  type: string;
  description: string;
}

export interface DragonEvolutionStage {
  stage: string;
  name: string;
  description: string;
}

export interface DragonData {
  id: DragonId;
  name: string;
  title: string;
  element: string;
  accentHex: string;
  surfaceTint: string;
  image: string;
  shortSummary: string;
  originStory: string;
  personality: string;
  powers: string[];
  specialAbilities: DragonAbility[];
  eggRegion: string;
  eggTitle: string;
  eggLocationDetail: string;
  eggLore: string;
  incubationProcess: string;
  hatchingEvent: string;
  evolution: DragonEvolutionStage[];
}

export interface HeroEquipment {
  slot: string;
  name: string;
  note: string;
}

export interface HeroData {
  id: HeroId;
  name: string;
  title: string;
  archetype: string;
  accentHex: string;
  image: string;
  origin: string;
  shortSummary: string;
  story: string;
  personality: string;
  abilities: { name: string; role: string; description: string }[];
  equipment: HeroEquipment[];
  dragonRelation: string;
  canonNote: string;
  monogram: string;
  weaponGlyph: 'sword' | 'staff' | 'bow';
}

export interface MapSubLocation {
  name: string;
  description: string;
  danger: 'Moderado' | 'Elevado' | 'Crítico' | 'Lendário';
}

export interface RegionData {
  id: DragonId;
  name: string;
  dragonName: string;
  element: string;
  accentHex: string;
  climate: string;
  narrative: string;
  corruptedStatus: string;
  creatures: string[];
  mapCenter: { x: number; y: number };
  polygonPoints: string;
  locations: MapSubLocation[];
}

export interface BestiaryEntry {
  id: string;
  name: string;
  classification: 'Chefe Supremo' | 'Guardião Corrompido' | 'Criatura Ancestral';
  region: string;
  element: string;
  accentHex: string;
  threatLevel: string;
  image?: string;
  description: string;
  loreOrigin: string;
}

export interface StoryChapter {
  number: string;
  title: string;
  era: string;
  summary: string;
  paragraphs: string[];
  dialogue: { speaker: string; line: string };
}

export interface EvolutionStageGlobal {
  index: number;
  phase: string;
  title: string;
  requirement: string;
  description: string;
  visualTransformation: string;
}

export interface WhitepaperSection {
  id: string;
  number: string;
  title: string;
  status: 'História Oficial' | 'Base do Jogo' | 'Em Preparação' | 'Visão de Futuro';
  lead: string;
  paragraphs: string[];
  bullets?: string[];
  table?: { headers: string[]; rows: string[][] };
}

export const DRAGONS: DragonData[] = [
  {
    id: 'ignar',
    name: 'IGNAR',
    title: 'O Soberano das Cinzas e da Forja Primordial',
    element: 'Fogo',
    accentHex: '#c43e2b',
    surfaceTint: 'rgba(196, 62, 43, 0.08)',
    image: '/src/assets/images/dragon_ignar_fire_1797327957817.webp',
    shortSummary:
      'Nascido do núcleo fundido do continente, Ignar guarda o calor que impede Darkoria de sucumbir ao vazio eterno.',
    originStory:
      'Antes que a primeira muralha fosse erguida em Darkoria, o solo era apenas magma e escuridão. Das fendas profundas da Cratera do Dragão emergiu Ignar, forjando cadeias montanhosas com cada batida de asa. Sua couraça de obsidiana rachada oculta veias de fogo vivo que jamais se apagam. Durante a Guerra contra Azrak, foi Ignar quem abriu a primeira brecha na carapaça de sombras do Devorador de Almas, pagando com quase toda a sua chama para travar o avanço da dimensão proibida.',
    personality:
      'Austero, impetuoso e profundamente protetor dos fortes de espírito. Ignar despreza a covardia e a hesitação, mas reconhece de imediato a coragem silenciosa daqueles que enfrentam o medo sem recuar.',
    powers: [
      'Domínio absoluto do magma e das tempestades de cinzas',
      'Forja ancestral capaz de temperar armas contra a corrupção de Azrak',
      'Escamas de obsidiana resistentes a maldições térmicas e lâminas comuns',
      'Sopro incandescente que purifica solo corrompido pelo Abismo',
    ],
    specialAbilities: [
      {
        name: 'Fúria da Cratera',
        type: 'Ofensiva Suprema',
        description:
          'Ignar concentra calor primordial no tórax e libera uma onda circular de fogo líquido que rompe selos sombrios e incendeia inimigos em larga área.',
      },
      {
        name: 'Manto de Obsidiana',
        type: 'Defesa Elemental',
        description:
          'Endurece suas placas vulcânicas por breves instantes, refletindo dano corpo a corpo em forma de estilhaços incandescentes.',
      },
      {
        name: 'Julgamento de Brasas',
        type: 'Controle de Campo',
        description:
          'Invoca pilares de fogo nos pontos onde o inimigo pisa, fragmentando formações e expondo vulnerabilidades.',
      },
    ],
    eggRegion: 'Região de Ignar — Cratera do Dragão',
    eggTitle: 'Brasa Imortal',
    eggLocationDetail:
      'Oculto no leito adormecido da Cratera do Dragão, sob camadas de basalto vítreo e guardiões corrompidos pela fumaça.',
    eggLore:
      'Conhecido nas crônicas como a Brasa Imortal, o ovo de Ignar não esfria mesmo quando submerso em neve glacial. Sua casca escura é atravessada por fissuras douradas que pulsam como o coração de uma forja sempre que o selo de Azrak se enfraquece.',
    incubationProcess:
      'Para despertar a Brasa Imortal, o portador deve atravessar o Desfiladeiro Flamejante e banhar o ovo no calor controlado da Fortaleza Vulcânica, mantendo o equilíbrio entre chama pura e contenção para que a casca não rompa antes da hora.',
    hatchingEvent:
      'No instante do nascimento, o céu sobre o Vale das Cinzas se tinge de ouro escuro. As primeiras batidas de asa do filhote transformam a fuligem ao redor em faíscas cristalinas.',
    evolution: [
      { stage: 'I', name: 'Ovo da Brasa Imortal', description: 'Casca de obsidiana pulsante com veias rubras adormecidas.' },
      { stage: 'II', name: 'Incubação na Forja', description: 'Fissuras se abrem lentamente; emana calor protetor ao portador.' },
      { stage: 'III', name: 'Nascimento', description: 'Filhote draconiano de chamas instáveis e escamas ainda opacas.' },
      { stage: 'IV', name: 'Draco Vulcânico', description: 'Voo curto, chifres curvados formados e sopro de cinzas ativas.' },
      { stage: 'V', name: 'Ignar Desperto', description: 'Forma ancestral completa com armadura de obsidiana e magma vivo.' },
    ],
  },
  {
    id: 'glacius',
    name: 'GLACIUS',
    title: 'O Guardião do Silêncio e da Aurora Congelada',
    element: 'Gelo',
    accentHex: '#5ea8d4',
    surfaceTint: 'rgba(94, 168, 212, 0.08)',
    image: '/src/assets/images/dragon_glacius_ice_1797327959181.webp',
    shortSummary:
      'Senhor dos picos perpétuos e do Lago dos Espelhos, Glacius preservou a memória congelada de Darkoria durante dez milênios.',
    originStory:
      'Quando o mundo ainda fervia após seu nascimento, Glacius soprou o primeiro vento do norte, equilibrando os mares e moldando as cordilheiras glaciais. Suas escamas translúcidas refratam a luz da aurora como safiras talhadas. Na guerra final contra Azrak, Glacius congelou rios inteiros de energia profana, aprisionando o exército do Devorador em estátuas de cristal antes de unir sua essência ao selo ancestral.',
    personality:
      'Sereno, analítico e implacável quando provocado. Glacius valoriza a paciência, a estratégia e a clareza de mente. Para ele, a pressa cega é a primeira porta aberta à corrupção.',
    powers: [
      'Manipulação de tempestades glaciais e geada arcana',
      'Preservação temporal por meio de cristalização estática',
      'Escamas refrativas que dispersam rajadas mágicas hostis',
      'Visão aguçada através de nevascas e ilusões sombrias',
    ],
    specialAbilities: [
      {
        name: 'Prisão da Aurora',
        type: 'Controle Supremo',
        description:
          'Ergue pilares de gelo translúcido que imobilizam alvos e bloqueiam avanços de energia corrompida.',
      },
      {
        name: 'Sopro do Espelho',
        type: 'Ofensiva Elemental',
        description:
          'Projeta uma névoa cristalina em cone que reduz a velocidade dos oponentes e fragiliza suas defesas.',
      },
      {
        name: 'Lança do Abismo Branco',
        type: 'Precisão Perfurante',
        description:
          'Conjura estacas glaciais suspensas que caem em cadência precisa sobre chefes e estruturas sombrias.',
      },
    ],
    eggRegion: 'Região de Glacius — Abismo do Inverno',
    eggTitle: 'Lágrima de Safira',
    eggLocationDetail:
      'Repousa suspenso em uma câmara de gelo puro nas profundezas do Abismo do Inverno, refletido pela superfície do Lago dos Espelhos.',
    eggLore:
      'O ovo de Glacius, chamado Lágrima de Safira, parece esculpido em diamante azulado. Ao seu redor, o tempo corre mais devagar e os flocos de neve param no ar antes de tocar sua superfície.',
    incubationProcess:
      'Ao contrário da maioria das lendas draconianas, a Lágrima de Safira exige silêncio absoluto e frio extremo. Ela deve ser exposta ao reflexo da aurora no Lago dos Espelhos durante noites sem vento.',
    hatchingEvent:
      'A casca não explode: ela se abre como pétalas de vidro sonoro, emitindo um acorde grave que ecoa por toda a Cidadela Glacial.',
    evolution: [
      { stage: 'I', name: 'Lágrima de Safira', description: 'Ovo translúcido cercado por névoa fria e imóvel.' },
      { stage: 'II', name: 'Ressonância do Espelho', description: 'Linhas de aurora percorrem a casca a cada aproximação sombria.' },
      { stage: 'III', name: 'Nascimento', description: 'Filhote esguio de asas finas e olhar prateado.' },
      { stage: 'IV', name: 'Serpe Glacial', description: 'Desenvolve a coroa de espinhos gélidos e voo silencioso.' },
      { stage: 'V', name: 'Glacius Desperto', description: 'Forma ancestral imponente, senhor do inverno e da memória.' },
    ],
  },
  {
    id: 'noxar',
    name: 'NOXAR',
    title: 'O Vigia do Eclipse e das Fendas Silenciosas',
    element: 'Sombras',
    accentHex: '#8b5cf6',
    surfaceTint: 'rgba(139, 95, 191, 0.08)',
    image: '/src/assets/images/dragon_noxar_shadow_1797327959226.webp',
    shortSummary:
      'Temido até pelos mortais, Noxar domina a escuridão verdadeira — não como vilão, mas como sentinela da fenda onde Azrak foi selado.',
    originStory:
      'Muitos cronistas confundem sombras com maldade, mas Noxar nasceu antes que houvesse corrupção. Ele é a noite necessária para que as estrelas existam. Quando Azrak rasgou o véu entre dimensões, foi Noxar quem adentrou a Fenda das Sombras para enfrentar o Devorador no próprio território, costurando o rasgo dimensional com sua essência. Sua ausência deixou a Cidade dos Mortos vulnerável aos ecos do vazio.',
    personality:
      'Enigmático, solitário e de lealdade absoluta uma vez conquistada. Noxar fala pouco, prefere observar das alturas e desconfia de promessas grandiosas feitas sob luz forte.',
    powers: [
      'Travessia entre planos de sombra e ocultação instantânea',
      'Absorção de magia profana emitida pela dimensão proibida',
      'Asas espectrais que se desfazem em névoa para esquivar impactos',
      'Domínio dos ecos antigos e detecção de rupturas no selo',
    ],
    specialAbilities: [
      {
        name: 'Véu do Eclipse',
        type: 'Supremacia Tática',
        description:
          'Dissipa a própria presença física em fumaça violeta, reaparecendo atrás do inimigo com um golpe de garras sombrias.',
      },
      {
        name: 'Sentença da Fenda',
        type: 'Ofensiva Arcana',
        description:
          'Abre uma fissura temporária sob o adversário que drena sua energia corrompida e desestabiliza barreiras mágicas.',
      },
      {
        name: 'Mortalha do Silêncio',
        type: 'Supressão',
        description:
          'Anula conjurações inimigas em um raio próximo, obrigando o combate físico em meio à penumbra.',
      },
    ],
    eggRegion: 'Região de Noxar — Fenda das Sombras',
    eggTitle: 'Coração do Eclipse',
    eggLocationDetail:
      'Encontra-se em um pedestal quebrado sobre o abismo da Fenda das Sombras, cercado por ruínas góticas que desafiam a gravidade.',
    eggLore:
      'Chamado de Coração do Eclipse, o ovo de Noxar absorve a luz de tochas próximas. Sua superfície negra-fosca parece feita de ferro forjado sob a lua nova, com um halo violeta quase imperceptível.',
    incubationProcess:
      'O Coração do Eclipse só desperta em equilíbrio entre sombra e vontade firme. O portador precisa protegê-lo dos espectros da Cidade dos Mortos sem ceder ao desespero ou à sede de vingança.',
    hatchingEvent:
      'Durante o nascimento, as tochas ao redor apagam-se por três batimentos cardíacos. Ao se acenderem novamente, o filhote já repousa imóvel, observando com olhos violeta.',
    evolution: [
      { stage: 'I', name: 'Coração do Eclipse', description: 'Casca fosca que drena a luz ambiente ao seu redor.' },
      { stage: 'II', name: 'Vigília da Névoa', description: 'Fumaça tênue envolve o ovo quando ameaças se aproximam.' },
      { stage: 'III', name: 'Nascimento', description: 'Filhote ágil com asas translúcidas de sombra.' },
      { stage: 'IV', name: 'Asa do Crepúsculo', description: 'Capaz de curtos saltos sombrios e leitura de fendas.' },
      { stage: 'V', name: 'Noxar Desperto', description: 'Vigia ancestral pleno, terror das forças de Azrak.' },
    ],
  },
  {
    id: 'sylvara',
    name: 'SYLVARA',
    title: 'A Tecelã das Raízes e do Fôlego Antigo',
    element: 'Natureza',
    accentHex: '#4d9b6f',
    surfaceTint: 'rgba(77, 155, 111, 0.08)',
    image: '/src/assets/images/dragon_sylvara_nature_1797327959871.webp',
    shortSummary:
      'Alma viva do Bosque Esmeralda, Sylvara une as florestas subterrâneas às correntes de energia que sustentam toda vida em Darkoria.',
    originStory:
      'No amanhecer das eras, Sylvara entrelaçou suas raízes espirituais com a Árvore Ancestral, fazendo brotar vales inteiros sobre pedra nua. Seus chifres em forma de galhada ostentam runas douradas que cantam quando a estação muda. Durante a grande guerra, enquanto os irmãos feriam Azrak, Sylvara impediu que o veneno do Devorador secasse os rios e envenenasse a terra, sustentando os exércitos mortais até o sacrifício final.',
    personality:
      'Sábia, paciente e implacável na defesa do ciclo vital. Sylvara não teme a morte natural, mas combate ferozmente qualquer força que apodreça o mundo além do equilíbrio.',
    powers: [
      'Regeneração orgânica acelerada e purificação de miasmas',
      'Comunhão com raízes, feras e espíritos do Bosque Esmeralda',
      'Controle de cipós ancestrais e esporos luminosos defensivos',
      'Fortalecimento vital daqueles que protegem a terra',
    ],
    specialAbilities: [
      {
        name: 'Abraço da Árvore Ancestral',
        type: 'Suporte & Controle',
        description:
          'Faz emergir raízes colossais que aprisionam inimigos enquanto restauram gradualmente a vitalidade dos aliados próximos.',
      },
      {
        name: 'Runas de Seiva',
        type: 'Restauração',
        description:
          'Ilumina o solo com inscrições douradas que removem corrupção, venenos e maldições do Abismo.',
      },
      {
        name: 'Tempestade de Espinhos',
        type: 'Ofensiva Natural',
        description:
          'Dispara rajadas de madeira petrificada capazes de perfurar armaduras pesadas e escudos rúnicos.',
      },
    ],
    eggRegion: 'Região de Sylvara — Árvore Ancestral',
    eggTitle: 'Semente do Primeiro Mundo',
    eggLocationDetail:
      'Escondido no oco sagrado sob as raízes submersas da Árvore Ancestral, protegido pelo Pântano dos Sussurros.',
    eggLore:
      'Conhecido como Semente do Primeiro Mundo, o ovo de Sylvara é envolvido por nervuras de musgo esmeralda e filamentos dourados que florescem sempre que uma criatura inocente está por perto.',
    incubationProcess:
      'Deve ser regado com águas puras colhidas no Vale das Cachoeiras e consagrado no altar silencioso do Templo das Raízes, onde a seiva antiga reconhece a intenção do guardião.',
    hatchingEvent:
      'As raízes do templo se abrem suavemente e flores brancas desabrocham em pleno crepúsculo enquanto a jovem Sylvara respira pela primeira vez.',
    evolution: [
      { stage: 'I', name: 'Semente do Primeiro Mundo', description: 'Casca viva com musgo esmeralda e runas adormecidas.' },
      { stage: 'II', name: 'Canto da Seiva', description: 'Pequenos brotos dourados envolvem a base do ovo.' },
      { stage: 'III', name: 'Nascimento', description: 'Filhote curioso com asas de folhas escuras.' },
      { stage: 'IV', name: 'Guardiã do Bosque', description: 'Galhada rúnica desenvolvida e domínio sobre raízes.' },
      { stage: 'V', name: 'Sylvara Desperta', description: 'Encarnação plena da floresta ancestral e da cura primordial.' },
    ],
  },
  {
    id: 'aetherion',
    name: 'AETHERION',
    title: 'O Arauto da Alvorada e do Trono Celestial',
    element: 'Luz',
    accentHex: '#dfc07e',
    surfaceTint: 'rgba(223, 192, 126, 0.08)',
    image: '/src/assets/images/dragon_aetherion_light_1797327961835.webp',
    shortSummary:
      'O mais antigo dos cinco guardiões, Aetherion ergueu o selo sobre as nuvens e simboliza a esperança indomável de Darkoria.',
    originStory:
      'Acima das Montanhas Celestiais, onde o vento carrega o eco das estrelas, surgiu Aetherion. Suas escamas de marfim e ouro envelhecido refletem o primeiro raio de sol da criação. Quando Azrak emergiu, foi Aetherion quem reuniu os outros quatro dragões em um juramento único, unindo fogo, gelo, sombra, natureza e luz para forjar a prisão que durou dez mil anos.',
    personality:
      'Nobre, compassivo e firme em seu dever. Aetherion não ignora o preço do sacrifício e carrega o peso de lembrar cada era caída sem perder a fé na próxima geração.',
    powers: [
      'Manipulação da luz estelar e selos de contenção suprema',
      'Barreira celeste capaz de repelir invasões interdimensionais',
      'Visão profética de rupturas mágicas em todo o continente',
      'Cura radiante que reanima aliados à beira da queda',
    ],
    specialAbilities: [
      {
        name: 'Selo da Eternidade',
        type: 'Supremacia Ancestral',
        description:
          'Traça um círculo de luz dourada nos céus que enfraquece entidades do vazio e reforça a defesa de todo o grupo.',
      },
      {
        name: 'Alvorada Partida',
        type: 'Ofensiva Radiante',
        description:
          'Concentra feixes de luz estelar que perfuram armaduras corrompidas e revelam inimigos ocultos.',
      },
      {
        name: 'Asas da Redenção',
        type: 'Proteção Coletiva',
        description:
          'Estende suas asas emplumadas de ouro, convertendo o impacto de ataques mortais em energia purificada.',
      },
    ],
    eggRegion: 'Região de Aetherion — Trono Celestial',
    eggTitle: 'Relíquia da Alvorada',
    eggLocationDetail:
      'Repousa no altar elevado do Trono Celestial, alcançado apenas através das Ilhas Flutuantes acima da Costa das Estrelas.',
    eggLore:
      'O ovo de Aetherion, chamado Relíquia da Alvorada, brilha com um fulgor âmbar constante. Dizem os antigos sábios que enquanto esse ovo permanecer inteiro, a noite jamais poderá ser definitiva em Darkoria.',
    incubationProcess:
      'Requer a convergência dos ecos dos outros quatro elementos no Templo da Eternidade, onde a luz solar das altitudes desperta as inscrições douradas adormecidas na casca.',
    hatchingEvent:
      'Uma coluna de luz quente rompe as nuvens tempestuosas sobre as Montanhas Celestiais, anunciando a todos os reinos que a lenda retornou.',
    evolution: [
      { stage: 'I', name: 'Relíquia da Alvorada', description: 'Ovo de marfim e ouro com leve resplendor estelar.' },
      { stage: 'II', name: 'Canto das Alturas', description: 'Runas luminosas giram lentamente ao redor da casca.' },
      { stage: 'III', name: 'Nascimento', description: 'Filhote de plumas douradas e olhar sereno.' },
      { stage: 'IV', name: 'Sentinela Celeste', description: 'Voo elevado e domínio de barreiras de luz.' },
      { stage: 'V', name: 'Aetherion Desperto', description: 'Majestade ancestral completa, portador do selo final.' },
    ],
  },
];

export const HEROES: HeroData[] = [
  {
    id: 'kael',
    name: 'KAEL',
    title: 'O Lâmina de Cinza',
    archetype: 'Guerreiro · Linha de Frente',
    accentHex: '#c43e2b',
    image: '/src/assets/images/hero_kael_warrior_1797328455512.webp',
    origin: 'Fronteiras do Vale das Cinzas',
    shortSummary:
      'Um combatente forjado em batalhas brutais contra as criaturas que escapam das fendas vulcânicas.',
    story:
      'Crescido sob a fumaça constante do Vale das Cinzas, Kael aprendeu cedo que sobrevivência exige disciplina e aço firme. Após testemunhar o despertar das primeiras criaturas corrompidas próximas às ruínas antigas, deixou seu posto na guarda local em busca dos vestígios do primeiro ovo draconiano.',
    personality:
      'Direto, obstinado e protetor. Kael fala com ações e assume o peso da linha de frente antes que qualquer aliado caia.',
    abilities: [
      {
        name: 'Golpe da Forja',
        role: 'Ataque Pesado',
        description: 'Desfere um arco amplo de aço aquecido que rompe guardas inimigas e recua monstros menores.',
      },
      {
        name: 'Postura de Bastião',
        role: 'Defesa',
        description: 'Firma os pés no solo, reduzindo o impacto frontal recebido e protegendo aliados próximos.',
      },
      {
        name: 'Investida de Cinza',
        role: 'Mobilidade',
        description: 'Avança rapidamente sobre o alvo, interrompendo conjurações perigosas.',
      },
    ],
    equipment: [
      { slot: 'Arma Principal', name: 'Espada Bastarda de Basalto', note: 'Lâmina pesada equilibrada para combates prolongados.' },
      { slot: 'Armadura', name: 'Couraça da Vigília Rubra', note: 'Placas escurecidas reforçadas contra calor e impacto.' },
      { slot: 'Relíquia', name: 'Selo de Brasa Antiga', note: 'Amuleto que ressoa fracamente perto da Região de Ignar.' },
    ],
    dragonRelation:
      'Sua determinação ecoa a têmpera de Ignar. Kael é o primeiro a perceber o pulsar subterrâneo que aponta para a Cratera do Dragão.',
    canonNote:
      'Baseado no personagem oficial Kael citado no escopo do projeto. Detalhes narrativos expandidos para consistência editorial com o universo de Darkoria (separados do build ativo em darkoria-rpg.vercel.app).',
    monogram: 'K',
    weaponGlyph: 'sword',
  },
  {
    id: 'morvan',
    name: 'MORVAN',
    title: 'O Cronista das Sombras',
    archetype: 'Mago · Arcano & Sombra',
    accentHex: '#8b5cf6',
    image: '/src/assets/images/hero_morvan_mage_1797328455692.webp',
    origin: 'Arredores da Floresta Sombria',
    shortSummary:
      'Estudioso das runas do selo antigo, capaz de ler as cicatrizes deixadas por Azrak no tecido do mundo.',
    story:
      'Morvan dedicou anos à tradução de tabuletas partidas encontradas nos limites da Floresta Sombria e da Cidade dos Mortos. Ao descobrir que o enfraquecimento do selo seguia um padrão astronômico preciso, uniu-se a Kael e Lunara para impedir que o Devorador de Almas rompesse sua prisão.',
    personality:
      'Calmo, curioso e pragmático. Morvan não teme o desconhecido; ele o estuda até transformá-lo em vantagem tática.',
    abilities: [
      {
        name: 'Pulso do Vazio Contido',
        role: 'Dano Arcano',
        description: 'Canaliza energia sombria controlada em um projétil preciso que enfraquece a resistência mágica.',
      },
      {
        name: 'Ruptura de Selo',
        role: 'Suporte Tático',
        description: 'Desfaz barreiras rúnicas inimigas e revela pontos fracos de chefes ancestrais.',
      },
      {
        name: 'Passo da Penumbra',
        role: 'Evasão',
        description: 'Desloca-se brevemente através das sombras para escapar de golpes em área.',
      },
    ],
    equipment: [
      { slot: 'Arma Principal', name: 'Cajado de Obsidiana e Prata', note: 'Canalizador antigo marcado com símbolos da Fenda.' },
      { slot: 'Vestimenta', name: 'Manto do Arquivo Noturno', note: 'Tecido escuro costurado para suportar a névoa arcana.' },
      { slot: 'Relíquia', name: 'Tomo das Cinco Eras', note: 'Manuscrito fragmentado com pistas sobre os cinco ovos.' },
    ],
    dragonRelation:
      'Morvan compreende a natureza dual de Noxar e Glacius, sabendo que sombra e silêncio também foram instrumentos do selo primordial.',
    canonNote:
      'Baseado no personagem oficial Morvan citado no escopo do projeto. Detalhes narrativos expandidos para consistência editorial com o universo de Darkoria (separados do build ativo em darkoria-rpg.vercel.app).',
    monogram: 'M',
    weaponGlyph: 'staff',
  },
  {
    id: 'lunara',
    name: 'LUNARA',
    title: 'A Guardiã do Bosque Prateado',
    archetype: 'Arqueira / Guardiã · Natureza & Luz',
    accentHex: '#4d9b6f',
    image: '/src/assets/images/hero_lunara_ranger_1797328457411.webp',
    origin: 'Margens do Bosque Esmeralda',
    shortSummary:
      'Rastreadora silenciosa guiada pelos sinais das matas e pelo brilho distante da Costa das Estrelas.',
    story:
      'Nascida entre as raízes antigas do Bosque Esmeralda, Lunara notou antes de qualquer reino humano que os animais migravam em pânico e as nascentes escureciam. Com arco em punho e sentidos apurados, ela guia o grupo pelas trilhas esquecidas onde repousam os ovos perdidos.',
    personality:
      'Observadora, compassiva e precisa. Lunara prefere evitar derramamento de sangue inútil, mas jamais hesita ao defender a vida.',
    abilities: [
      {
        name: 'Flecha de Alvorada',
        role: 'Precisão',
        description: 'Disparo longo imbudo de luz clara, letal contra criaturas nascidas da corrupção.',
      },
      {
        name: 'Trilha das Raízes',
        role: 'Controle',
        description: 'Retarda o avanço de inimigos em linha reta usando vinhas espirituais.',
      },
      {
        name: 'Fôlego da Floresta',
        role: 'Sustentação',
        description: 'Revigora a stamina e alivia venenos e exaustão durante longas travessias.',
      },
    ],
    equipment: [
      { slot: 'Arma Principal', name: 'Arco Recurvo de Teixo Antigo', note: 'Entalhado à mão em madeira do Vale das Cachoeiras.' },
      { slot: 'Armadura', name: 'Couro de Vigília Esmeralda', note: 'Leve e silencioso, ideal para exploração e disparo.' },
      { slot: 'Relíquia', name: 'Pingente da Estrela Guia', note: 'Orienta o portador sob tempestades e neblina espessa.' },
    ],
    dragonRelation:
      'Sua sintonia com o ciclo natural a conecta diretamente à herança de Sylvara e ao resplendor longínquo de Aetherion.',
    canonNote:
      'Baseado no personagem oficial Lunara citado no escopo do projeto. Detalhes narrativos expandidos para consistência editorial com o universo de Darkoria (separados do build ativo em darkoria-rpg.vercel.app).',
    monogram: 'L',
    weaponGlyph: 'bow',
  },
  {
    id: 'ryker',
    name: 'RYKER',
    title: 'A Lâmina do Crepúsculo',
    archetype: 'Assassino · Curta Distância & Crítico',
    accentHex: '#5ea8d4',
    image: '/src/assets/images/hero_ryker_assassin_1797340410955.webp',
    origin: 'Vielas Sombrias da Cidadela Antiga',
    shortSummary:
      'Especialista em ataques rápidos de curta distância, alta mobilidade, dano explosivo e chance crítica elevada.',
    story:
      'Treinado para sobreviver onde a força bruta falha, Ryker domina o combate ágil de curta distância com adagas gêmeas. Sua precisão cirúrgica e passivas de sinergia elementar com os dragões permitem eliminar alvos prioritários antes que a corrupção avance.',
    personality:
      'Frio, observador e letal. Ryker age sem desperdício de movimentos e mantém foco absoluto no momento exato de atacar.',
    abilities: [
      {
        name: 'Corte Relâmpago',
        role: 'Ataque Rápido',
        description:
          'Sequência veloz de curta distância com chance crítica elevada e dano explosivo sobre inimigos expostos.',
      },
      {
        name: 'Passo Espectral',
        role: 'Alta Mobilidade',
        description:
          'Desloca-se instantaneamente para flanquear hordas ou escapar de áreas de impacto de chefes.',
      },
      {
        name: 'Ressonância Draconiana',
        role: 'Passiva de Sinergia',
        description:
          'Amplifica golpes críticos com sinergia elementar ligada ao dragão ativo e à árvore de habilidades da partida.',
      },
    ],
    equipment: [
      {
        slot: 'Armas Principais',
        name: 'Adagas Gêmeas de Aço Sombrio',
        note: 'Lâminas curvas equilibradas para velocidade extrema e golpes críticos.',
      },
      {
        slot: 'Armadura',
        name: 'Couraça de Couro Obsidiano',
        note: 'Proteção leve projetada para mobilidade máxima em combate fechado.',
      },
      {
        slot: 'Progressão',
        name: 'Árvore de Habilidades & Legado',
        note: 'Integrado à evolução de partida e aos bônus de legado global do elenco.',
      },
    ],
    dragonRelation:
      'Ryker canaliza passivas de sinergia elementar com os cinco dragões ancestrais, convertendo agilidade em dano crítico devastador.',
    canonNote:
      'Personagem oficial jogável do elenco de DARKORIA. Integrado às árvores de habilidades, evolução de partida e bônus de legado global.',
    monogram: 'R',
    weaponGlyph: 'sword',
  },
  {
    id: 'theron',
    name: 'THERON',
    title: 'O Bastião de Ferro',
    archetype: 'Tanque · Vanguarda Blindada',
    accentHex: '#e08a2e',
    image: '/src/assets/images/hero_theron_tank_1797340411411.webp',
    origin: 'Muralhas da Fortaleza Antiga',
    shortSummary:
      'Linha de frente pesada com alta resistência e defesa, controle de impacto e absorção de dano contra hordas e chefes.',
    story:
      'Veterano de incontáveis cercos, Theron carrega o peso da vanguarda blindada de Darkoria. Com escudo maciço e martelo de guerra, absorve investidas brutais contra hordas e chefes enquanto ativa sinergias elementais com os dragões para sustentar todo o elenco.',
    personality:
      'Inabalável, disciplinado e protetor. Theron jamais recua enquanto houver um aliado atrás de seu escudo.',
    abilities: [
      {
        name: 'Impacto do Bastião',
        role: 'Controle de Impacto',
        description:
          'Golpe pesado com escudo e martelo que interrompe investidas e desestabiliza hordas ao redor.',
      },
      {
        name: 'Égide Blindada',
        role: 'Absorção de Dano',
        description:
          'Eleva a defesa e reduz drasticamente o dano recebido contra ataques de chefes e criaturas corrompidas.',
      },
      {
        name: 'Juramento dos Dragões',
        role: 'Passiva de Sinergia',
        description:
          'Converte resistência em sinergia elementar draconiana integrada à evolução de partida.',
      },
    ],
    equipment: [
      {
        slot: 'Armamento',
        name: 'Martelo de Guerra & Escudo Rúnico',
        note: 'Conjunto pesado forjado para segurar a linha de frente contra chefes.',
      },
      {
        slot: 'Armadura',
        name: 'Placas Completas de Ferro e Ouro',
        note: 'Blindagem espessa de alta resistência projetada para absorção de impacto.',
      },
      {
        slot: 'Progressão',
        name: 'Árvore de Habilidades & Legado',
        note: 'Integrado à evolução de partida e aos bônus de legado global do elenco.',
      },
    ],
    dragonRelation:
      'A firmeza de Theron reflete o selo ancestral dos cinco dragões, atuando como pilar defensivo em sinergia elementar com o grupo.',
    canonNote:
      'Personagem oficial jogável do elenco de DARKORIA. Integrado às árvores de habilidades, evolução de partida e bônus de legado global.',
    monogram: 'T',
    weaponGlyph: 'sword',
  },
];

export const REGIONS: RegionData[] = [
  {
    id: 'ignar',
    name: 'Região de Ignar',
    dragonName: 'IGNAR',
    element: 'Fogo',
    accentHex: '#c43e2b',
    climate: 'Vulcânico, árido e marcado por rios de magma',
    narrative:
      'Território de basalto negro e céus incandescentes onde a terra ainda lembra o rugido do Soberano das Cinzas. A corrupção de Azrak transforma cinzas comuns em criaturas famintas.',
    corruptedStatus: 'Atividade vulcânica elevada e avanço de criaturas de brasa',
    creatures: ['Colosso de Cinza', 'Cão de Magma', 'Golem de Basalto'],
    mapCenter: { x: 28, y: 71 },
    polygonPoints: '12,56 36,56 42,78 24,89 10,82',
    locations: [
      { name: 'Vale das Cinzas', description: 'Planície escura coberta por fuligem perpétua e ruínas de antigos postos de vigia.', danger: 'Moderado' },
      { name: 'Floresta Rubra', description: 'Bosque retorcido de troncos carbonizados com folhas em tom de brasa seca.', danger: 'Moderado' },
      { name: 'Fortaleza Vulcânica', description: 'Cidadela esculpida em rocha viva sobre penhascos de lava ativa.', danger: 'Elevado' },
      { name: 'Desfiladeiro Flamejante', description: 'Cânion estreito onde rajadas térmicas tornam a travessia mortal.', danger: 'Crítico' },
      { name: 'Cratera do Dragão', description: 'O coração adormecido onde o ovo de Ignar permanece oculto.', danger: 'Lendário' },
    ],
  },
  {
    id: 'glacius',
    name: 'Região de Glacius',
    dragonName: 'GLACIUS',
    element: 'Gelo',
    accentHex: '#5ea8d4',
    climate: 'Polar, cristalino e sob auroras perpétuas',
    narrative:
      'Ao norte, o silêncio congela até o som das espadas. Estruturas de gelo translúcido preservam memórias de eras passadas sob céus riscados de azul pálido.',
    corruptedStatus: 'Trincas arcanas surgem no Lago dos Espelhos',
    creatures: ['Soberano do Lago Partido', 'Lobo Glacial', 'Espectro da Geada'],
    mapCenter: { x: 34, y: 24 },
    polygonPoints: '15,12 49,10 51,34 33,40 16,32',
    locations: [
      { name: 'Planície Congelada', description: 'Extensão aberta varrida por ventos cortantes e nevascas súbitas.', danger: 'Moderado' },
      { name: 'Floresta dos Pinheiros', description: 'Coníferas monumentais vergadas sob camadas seculares de neve.', danger: 'Moderado' },
      { name: 'Lago dos Espelhos', description: 'Superfície gélida perfeitamente lisa que reflete ecos do passado.', danger: 'Elevado' },
      { name: 'Cidadela Glacial', description: 'Fortificação de safira congelada abandonada desde a guerra antiga.', danger: 'Crítico' },
      { name: 'Abismo do Inverno', description: 'Fenda profunda onde a Lágrima de Safira espera em silêncio.', danger: 'Lendário' },
    ],
  },
  {
    id: 'sylvara',
    name: 'Região de Sylvara',
    dragonName: 'SYLVARA',
    element: 'Natureza',
    accentHex: '#4d9b6f',
    climate: 'Úmido, ancestral e tomado por florestas colossais',
    narrative:
      'O pulmão vivo de Darkoria. Raízes do tamanho de pontes sustentam santuários submersos onde o tempo parece obedecer ao ritmo lento das árvores.',
    corruptedStatus: 'Pântanos avançam sobre antigas trilhas do Bosque Esmeralda',
    creatures: ['Praga do Pântano', 'Guardião de Musgo', 'Serpe das Cachoeiras'],
    mapCenter: { x: 50, y: 47 },
    polygonPoints: '34,36 66,35 66,57 46,65 32,54',
    locations: [
      { name: 'Bosque Esmeralda', description: 'Dossel denso atravessado por fendas suaves de luz dourada.', danger: 'Moderado' },
      { name: 'Pântano dos Sussurros', description: 'Águas turvas onde ecos antigos tentam desviar viajantes da trilha.', danger: 'Elevado' },
      { name: 'Vale das Cachoeiras', description: 'Quedas d’água cristalinas que alimentam os rios de todo o continente.', danger: 'Moderado' },
      { name: 'Templo das Raízes', description: 'Santuário escavado sob troncos entrelaçados e runas vivas.', danger: 'Crítico' },
      { name: 'Árvore Ancestral', description: 'O tronco monumental que guarda o ovo de Sylvara.', danger: 'Lendário' },
    ],
  },
  {
    id: 'noxar',
    name: 'Região de Noxar',
    dragonName: 'NOXAR',
    element: 'Sombras',
    accentHex: '#8b5cf6',
    climate: 'Sombrio, enevoado e marcado por eclipses recorrentes',
    narrative:
      'A cicatriz mais próxima da dimensão proibida. Catedrais quebradas erguem-se sobre o abismo enquanto a névoa violeta testa a sanidade dos exploradores.',
    corruptedStatus: 'A Fenda das Sombras libera ecos diretos de Azrak',
    creatures: ['Arauto da Cidade dos Mortos', 'Cavaleiro do Eclipse', 'Sombra Errante'],
    mapCenter: { x: 73, y: 69 },
    polygonPoints: '56,56 89,58 88,88 60,86 52,69',
    locations: [
      { name: 'Campos da Desolação', description: 'Terras silenciosas onde estandartes da guerra ancestral ainda resistem.', danger: 'Elevado' },
      { name: 'Floresta Sombria', description: 'Árvores sem folhas envoltas em neblina densa e fria.', danger: 'Elevado' },
      { name: 'Cidade dos Mortos', description: 'Mausoléus góticos habitados por espectros de antigas legiões.', danger: 'Crítico' },
      { name: 'Fortaleza do Abismo', description: 'Bastião partido construído para vigiar o rasgo dimensional.', danger: 'Crítico' },
      { name: 'Fenda das Sombras', description: 'O abismo proibido onde repousa o Coração do Eclipse.', danger: 'Lendário' },
    ],
  },
  {
    id: 'aetherion',
    name: 'Região de Aetherion',
    dragonName: 'AETHERION',
    element: 'Luz',
    accentHex: '#dfc07e',
    climate: 'Elevado, etéreo e banhado em luz estelar',
    narrative:
      'Erguida acima das nuvens de tempestade, a região celeste conecta o continente aos antigos observatórios onde os cinco dragões selaram seu pacto.',
    corruptedStatus: 'As ilhas flutuantes oscilam com o enfraquecimento do selo',
    creatures: ['Sentinela Caído', 'Vigia Astral', 'Armadura Solar Corrompida'],
    mapCenter: { x: 74, y: 25 },
    polygonPoints: '59,8 90,10 92,43 68,42 58,28',
    locations: [
      { name: 'Costa das Estrelas', description: 'Falésias alvas voltadas para o oceano onde fragmentos de luz desaguam.', danger: 'Moderado' },
      { name: 'Montanhas Celestiais', description: 'Picos verticais que atravessam o mar de nuvens sombrias.', danger: 'Elevado' },
      { name: 'Ilhas Flutuantes', description: 'Ruínas de mármore suspensas por antigos selos gravitacionais.', danger: 'Crítico' },
      { name: 'Templo da Eternidade', description: 'Biblioteca sagrada onde se registra a cronologia das eras.', danger: 'Crítico' },
      { name: 'Trono Celestial', description: 'O altar supremo onde a Relíquia da Alvorada aguarda.', danger: 'Lendário' },
    ],
  },
];

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    number: 'Capítulo I',
    title: 'A Era dos Cinco Guardiões',
    era: 'Há mais de 10.000 anos',
    summary:
      'Quando Darkoria era jovem, cinco dragões ancestrais mantinham o equilíbrio entre fogo, gelo, sombra, natureza e luz.',
    paragraphs: [
      'Antes que o tempo ganhasse nome nos pergaminhos mortais, o continente de Darkoria era sustentado pela harmonia de cinco vontades colossais. Ignar moldava as montanhas e guardava o calor do mundo; Glacius acalmava os mares sob o manto da aurora; Sylvara tecia as raízes que davam vida à pedra; Noxar vigiava os limites silenciosos da noite; e Aetherion unia todos sob a promessa da alvorada.',
      'Os reinos mortais prosperavam à sombra respeitosa desses guardiões. Nenhuma guerra durava mais que uma estação, e nenhuma colheita secava sem motivo.',
    ],
    dialogue: {
      speaker: 'Aetherion, aos seus irmãos',
      line: 'Enquanto nossas cinco vozes ressoarem em equilíbrio, nada do que existe além do véu encontrará brecha para tocar este mundo.',
    },
  },
  {
    number: 'Capítulo II',
    title: 'A Ascensão de Azrak',
    era: 'A Queda da Primeira Luz',
    summary:
      'De uma dimensão proibida emergiu Azrak, o Devorador de Almas, faminto pela energia vital de toda Darkoria.',
    paragraphs: [
      'O céu não se partiu com trovão, mas com um silêncio que engoliu o canto das aves. Do outro lado de uma fenda rasgada na noite surgiu Azrak, o Devorador de Almas — uma entidade sem piedade nascida da fome pura.',
      'Por onde sua sombra passava, florestas murchavam em horas, rios congelavam em lodo negro e cidades inteiras perdiam o brilho dos olhos. Nem as legiões mortais nem as muralhas mais altas conseguiram detê-lo.',
    ],
    dialogue: {
      speaker: 'Azrak, o Devorador de Almas',
      line: 'Vocês chamam de lar aquilo que foi feito apenas para alimentar minha travessia. Entreguem o mundo ao silêncio.',
    },
  },
  {
    number: 'Capítulo III',
    title: 'O Sacrifício e a Dispersão',
    era: 'A Guerra Ancestral',
    summary:
      'Para aprisionar Azrak, os cinco dragões sacrificaram seus próprios poderes. A explosão espalhou seus cinco ovos pelo continente.',
    paragraphs: [
      'Reunidos sobre a fenda que ameaçava engolir o mundo, os cinco dragões entrelaçaram seus elementos em um único selo absoluto. Ignar doou sua chama eterna, Glacius sua contenção imóvel, Sylvara seu fôlego vital, Noxar o domínio da própria fenda e Aetherion o selo final.',
      'O impacto aprisionou Azrak, mas despedaçou o poder dos guardiões. No clarão da explosão mágica, seus cinco ovos foram lançados para os cinco confins de Darkoria. Os dragões desapareceram, e ao longo dos milênios suas verdades tornaram-se lendas contadas ao redor de fogueiras.',
    ],
    dialogue: {
      speaker: 'Ignar, antes da explosão do selo',
      line: 'Que nossas cinzas guardem este instante. Um dia, quando o selo falhar, alguém encontrará o que deixamos para trás.',
    },
  },
  {
    number: 'Capítulo IV',
    title: 'O Selo Enfraquece',
    era: 'A Era Presente',
    summary:
      'Monstros retornam, regiões são corrompidas e a escuridão avança novamente. Cabe aos heróis encontrar os ovos e despertar as lendas.',
    paragraphs: [
      'Dez mil anos depois, rachaduras silenciosas abrem-se na prisão de Azrak. No Vale das Cinzas a terra sangra fogo instável; no Lago dos Espelhos o gelo trinca sem verão; no Pântano dos Sussurros a água escurece; e na Fenda das Sombras os mortos voltam a marchar.',
      'Diante do colapso iminente, a missão é clara: atravessar as cinco regiões, encontrar os cinco ovos perdidos, despertar os dragões ancestrais e enfrentar a ameaça ancestral antes que Darkoria seja consumida.',
    ],
    dialogue: {
      speaker: 'Morvan, lendo a última profecia',
      line: 'As lendas não eram avisos do passado. Eram um mapa para o único amanhã que ainda nos resta.',
    },
  },
];

export const BESTIARY: BestiaryEntry[] = [
  {
    id: 'azrak',
    name: 'AZRAK, o Devorador de Almas',
    classification: 'Chefe Supremo',
    region: 'Fenda das Sombras (Dimensão Proibida)',
    element: 'Vazio / Sombras Profanas',
    accentHex: '#8b5cf6',
    threatLevel: 'Extremo',
    description:
      'Antagonista supremo de Darkoria. Alimenta-se da energia vital do mundo e corrompe regiões inteiras mesmo ainda parcialmente aprisionado.',
    loreOrigin:
      'Surgiu de uma dimensão proibida há 10 mil anos. Apenas o poder combinado dos cinco dragões ancestrais foi suficiente para selá-lo.',
  },
  {
    id: 'colosso-cinza',
    name: 'Colosso de Cinza',
    classification: 'Guardião Corrompido',
    region: 'Fortaleza Vulcânica',
    element: 'Fogo',
    accentHex: '#c43e2b',
    threatLevel: 'Crítico',
    description:
      'Gigante de basalto animado por brasas profanas que bloqueia a passagem ao Desfiladeiro Flamejante.',
    loreOrigin: 'Antiga estátua defensiva corrompida pelas emanações que vazam do selo enfraquecido.',
  },
  {
    id: 'espectro-espelho',
    name: 'Soberano do Lago Partido',
    classification: 'Guardião Corrompido',
    region: 'Lago dos Espelhos',
    element: 'Gelo',
    accentHex: '#5ea8d4',
    threatLevel: 'Crítico',
    description:
      'Entidade cristalina que assume formas distorcidas dos antigos guerreiros caídos na guerra contra Azrak.',
    loreOrigin: 'Eco preso na superfície gélida do norte desde a dispersão dos ovos.',
  },
  {
    id: 'devorador-raizes',
    name: 'Praga do Pântano',
    classification: 'Criatura Ancestral',
    region: 'Pântano dos Sussurros',
    element: 'Natureza Corrompida',
    accentHex: '#4d9b6f',
    threatLevel: 'Elevado',
    description:
      'Criatura formada por raízes retorcidas e névoa venenosa que se alimenta da seiva vital da floresta.',
    loreOrigin: 'Manifestação direta do apodrecimento causado pela aproximação de Azrak.',
  },
  {
    id: 'sentinela-celeste',
    name: 'Sentinela Caído',
    classification: 'Guardião Corrompido',
    region: 'Templo da Eternidade',
    element: 'Luz / Vazio',
    accentHex: '#dfc07e',
    threatLevel: 'Crítico',
    description:
      'Autômato sagrado que protege os acessos ao Trono Celestial, atacando intrusos com feixes implacáveis.',
    loreOrigin: 'Guardião fiel que não distingue mais aliados de ameaças após dez milênios de isolamento.',
  },
  {
    id: 'legiao-morta',
    name: 'Arauto da Cidade dos Mortos',
    classification: 'Criatura Ancestral',
    region: 'Cidade dos Mortos',
    element: 'Sombras',
    accentHex: '#8b5cf6',
    threatLevel: 'Elevado',
    description:
      'Comandante espectral que ergue soldados caídos das ruínas para impedir que mortais alcancem a Fenda.',
    loreOrigin: 'Guerreiros aprisionados entre a vida e o vazio durante o colapso do selo.',
  },
];

export const EVOLUTION_STAGES: EvolutionStageGlobal[] = [
  {
    index: 1,
    phase: 'Estágio I',
    title: 'Ovo Adormecido',
    requirement: 'Descoberta na região ancestral',
    description:
      'O jogador localiza um dos cinco ovos perdidos em uma das áreas lendárias de Darkoria, ainda protegido por enigmas e guardiões.',
    visualTransformation: 'Casca intacta com fissuras sutis da cor do elemento.',
  },
  {
    index: 2,
    phase: 'Estágio II',
    title: 'Incubação',
    requirement: 'Ritual elemental específico',
    description:
      'Cada ovo exige condições únicas ligadas ao seu bioma — forja, espelho glacial, águas puras, eclipse ou luz das altitudes.',
    visualTransformation: 'Runas ancestrais iluminam-se em pulso lento ao redor do ovo.',
  },
  {
    index: 3,
    phase: 'Estágio III',
    title: 'Nascimento',
    requirement: 'Rompimento do selo do ovo',
    description:
      'O dragão nasce como filhote, estabelecendo o vínculo com o portador e liberando sua primeira aura elemental.',
    visualTransformation: 'Anatomia jovem, asas em formação e olhar desperto.',
  },
  {
    index: 4,
    phase: 'Estágio IV',
    title: 'Draco Jovem',
    requirement: 'Progressão em combates e missões',
    description:
      'À medida que enfrenta criaturas corrompidas e absorve fragmentos de selo, o dragão ganha porte, chifres e habilidades ativas.',
    visualTransformation: 'Couraça definida, voo sustentado e sopro elemental.',
  },
  {
    index: 5,
    phase: 'Estágio V',
    title: 'Dragão Ancestral Desperto',
    requirement: 'Domínio pleno do elemento',
    description:
      'A forma lendária retorna em toda sua majestade, capaz de enfrentar Azrak, o Devorador de Almas, ao lado dos heróis.',
    visualTransformation: 'Escala colossal, armadura natural completa e poder supremo.',
  },
];

export interface GalleryItem {
  title: string;
  caption: string;
  category: 'Dragões' | 'Heróis' | 'Cenários & Guerra' | 'Chefes';
  image: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    title: 'A Queda e o Despertar de Darkoria',
    caption: 'Arte oficial panorâmica · Os cinco domínios convergindo sob a tempestade.',
    category: 'Cenários & Guerra',
    image: HERO_KEY_ART,
  },
  {
    title: 'A Guerra Ancestral',
    caption: 'Os cinco dragões unindo seus elementos para selar a fenda dimensional de Azrak.',
    category: 'Cenários & Guerra',
    image: ANCIENT_WAR_ART,
  },
  {
    title: 'Atlas Ilustrado de Darkoria',
    caption: 'As cinco regiões ancestrais e o selo que une o continente.',
    category: 'Cenários & Guerra',
    image: WORLD_ATLAS_ART,
  },
  {
    title: 'Azrak, o Devorador de Almas',
    caption: 'Antagonista supremo emergindo da Fenda das Sombras.',
    category: 'Chefes',
    image: AZRAK_BOSS_ART,
  },
  {
    title: 'Ignar na Cratera do Dragão',
    caption: 'Fogo · Couraça de obsidiana e magma vivo no coração vulcânico.',
    category: 'Dragões',
    image: '/src/assets/images/dragon_ignar_fire_1797327957817.webp',
  },
  {
    title: 'Glacius sobre a Cidadela Glacial',
    caption: 'Gelo · Aurora boreal e escamas cristalinas sobre o Lago dos Espelhos.',
    category: 'Dragões',
    image: '/src/assets/images/dragon_glacius_ice_1797327959181.webp',
  },
  {
    title: 'Noxar na Fenda das Sombras',
    caption: 'Sombras · Eclipse total sobre a cidadela partida e o abismo violeta.',
    category: 'Dragões',
    image: '/src/assets/images/dragon_noxar_shadow_1797327959226.webp',
  },
  {
    title: 'Sylvara no Templo das Raízes',
    caption: 'Natureza · A guardiã ancestral diante da Árvore Ancestral.',
    category: 'Dragões',
    image: '/src/assets/images/dragon_sylvara_nature_1797327959871.webp',
  },
  {
    title: 'Aetherion no Trono Celestial',
    caption: 'Luz · Asas emplumadas em ouro antigo sobre as Ilhas Flutuantes.',
    category: 'Dragões',
    image: '/src/assets/images/dragon_aetherion_light_1797327961835.webp',
  },
  {
    title: 'Kael, o Lâmina de Cinza',
    caption: 'Guerreiro · Linha de frente forjada nas fronteiras do Vale das Cinzas.',
    category: 'Heróis',
    image: '/src/assets/images/hero_kael_warrior_1797328455512.webp',
  },
  {
    title: 'Morvan, o Cronista das Sombras',
    caption: 'Mago · Estudioso dos selos antigos e das ruínas da Floresta Sombria.',
    category: 'Heróis',
    image: '/src/assets/images/hero_morvan_mage_1797328455692.webp',
  },
  {
    title: 'Lunara, a Guardiã do Bosque Prateado',
    caption: 'Arqueira / Guardiã · Rastreadora silenciosa do Bosque Esmeralda.',
    category: 'Heróis',
    image: '/src/assets/images/hero_lunara_ranger_1797328457411.webp',
  },
  {
    title: 'Ryker, a Lâmina do Crepúsculo',
    caption: 'Assassino · Ataques rápidos, alta mobilidade, dano explosivo e crítico elevado.',
    category: 'Heróis',
    image: '/src/assets/images/hero_ryker_assassin_1797340410955.webp',
  },
  {
    title: 'Theron, o Bastião de Ferro',
    caption: 'Tanque · Vanguarda blindada de alta resistência, defesa e controle de impacto.',
    category: 'Heróis',
    image: '/src/assets/images/hero_theron_tank_1797340411411.webp',
  },
];

export const WHITEPAPER_SECTIONS: WhitepaperSection[] = [
  {
    id: 'introducao',
    number: '01',
    title: 'Introdução ao Universo',
    status: 'História Oficial',
    lead: 'DARKORIA é um universo de fantasia sombria estruturado em torno de mitologia própria, exploração de cinco regiões ancestrais e a restauração do equilíbrio draconiano.',
    paragraphs: [
      'Este Whitepaper consolida a narrativa oficial, a geografia do continente, o catálogo dos cinco dragões ancestrais, o perfil dos cinco heróis oficiais (Kael, Morvan, Lunara, Ryker e Theron) e o planejamento estrutural do projeto. Todo o documento separa explicitamente o que pertence ao cânone oficial, ao estágio jogável atual e às expansões futuras.',
      'Diferente de mundos genéricos, Darkoria adota o tom de realismo fantástico e tragédia épica: vitórias têm custo, o poder exige sacrifício e cada região carrega marcas visíveis da guerra ocorrida há dez mil anos.',
    ],
  },
  {
    id: 'mitologia',
    number: '02',
    title: 'História e Mitologia',
    status: 'História Oficial',
    lead: 'Cinco forças primordiais deram forma ao mundo antes que o primeiro reino mortal fosse erguido.',
    paragraphs: [
      'Segundo os fragmentos preservados no Templo da Eternidade, Darkoria nasceu do encontro entre o calor profundo da terra e o silêncio estelar. Os cinco dragões não eram simples monstros ou deuses distantes: eram pilares vivos responsáveis por manter cada aspecto natural em equilíbrio.',
      'A mitologia de Darkoria evita o maniqueísmo simples. Mesmo as sombras de Noxar e o inverno rigoroso de Glacius são partes necessárias do ciclo vital. A verdadeira ameaça é externa: Azrak, o Devorador de Almas, vindo de uma dimensão proibida.',
    ],
  },
  {
    id: 'cronologia',
    number: '03',
    title: 'Cronologia dos Acontecimentos',
    status: 'História Oficial',
    lead: 'Linha do tempo oficial das eras conhecidas até o enfraquecimento atual do selo.',
    paragraphs: [
      'Os registros do continente são divididos em quatro grandes eras que orientam tanto a narrativa principal quanto os eventos de exploração.',
    ],
    table: {
      headers: ['Marco Temporal', 'Era', 'Acontecimento Principal'],
      rows: [
        ['Era I — Primórdios', 'Despertar dos Cinco', 'Ignar, Glacius, Sylvara, Noxar e Aetherion moldam as cinco regiões de Darkoria.'],
        ['Há ~10.000 anos', 'A Guerra contra Azrak', 'Azrak rompe o véu da dimensão proibida e ameaça consumir a energia vital do mundo.'],
        ['O Grande Selo', 'Sacrifício e Dispersão', 'Os cinco dragões sacrificam seus poderes para aprisionar Azrak; seus ovos são espalhados.'],
        ['Milênios Silenciosos', 'Era das Lendas', 'Os dragões desaparecem; os reinos mortais tratam suas histórias como mitos.'],
        ['Era Presente', 'O Selo Enfraquece', 'Monstros retornam, regiões são corrompidas e os heróis partem em busca dos cinco ovos.'],
      ],
    },
  },
  {
    id: 'guerra-azrak',
    number: '04',
    title: 'A Guerra contra Azrak',
    status: 'História Oficial',
    lead: 'O conflito fundacional que definiu o estado atual de todas as cinco regiões do mapa.',
    paragraphs: [
      'Azrak não buscou conquistar territórios nem governar reinos. Sua natureza é o consumo absoluto da energia vital. Para impedir a aniquilação do continente, os cinco dragões ancestrais uniram suas essências em um ritual de contenção jamais repetido.',
      'A explosão mágica resultante selou Azrak, mas deixou cicatrizes permanentes: o solo vulcânico de Ignar nunca mais silenciou, o gelo de Glacius reteve ecos temporais, os pântanos de Sylvara tornaram-se traiçoeiros, a Fenda de Noxar permaneceu aberta em penumbra e as ilhas de Aetherion desprenderam-se do solo.',
    ],
  },
  {
    id: 'dragoes',
    number: '05',
    title: 'Os Cinco Dragões Ancestrais',
    status: 'História Oficial',
    lead: 'Cada dragão possui elemento, anatomia, personalidade, história de origem e papel único no selo.',
    paragraphs: [
      'Os cinco guardiões não são variações de uma mesma criatura. Eles representam arquétipos elementais distintos e complementares.',
    ],
    table: {
      headers: ['Dragão', 'Elemento', 'Título', 'Região do Ovo'],
      rows: [
        ['Ignar', 'Fogo', 'Soberano das Cinzas', 'Cratera do Dragão'],
        ['Glacius', 'Gelo', 'Guardião da Aurora Congelada', 'Abismo do Inverno'],
        ['Noxar', 'Sombras', 'Vigia do Eclipse', 'Fenda das Sombras'],
        ['Sylvara', 'Natureza', 'Tecelã das Raízes', 'Árvore Ancestral'],
        ['Aetherion', 'Luz', 'Arauto da Alvorada', 'Trono Celestial'],
      ],
    },
  },
  {
    id: 'ovos',
    number: '06',
    title: 'Os Cinco Ovos Perdidos',
    status: 'História Oficial',
    lead: 'A dispersão mágica transformou cada ovo em uma relíquia disputada pelo tempo e pela corrupção.',
    paragraphs: [
      'Após o sacrifício dos cinco dragões, seus ovos tornaram-se o único elo restante com o poder ancestral. Encontrá-los exige decifrar o ambiente e os perigos próprios de cada região.',
    ],
    bullets: [
      'Brasa Imortal (Ignar): mantido sob o calor da Cratera do Dragão.',
      'Lágrima de Safira (Glacius): suspenso no silêncio do Abismo do Inverno.',
      'Coração do Eclipse (Noxar): resguardado sobre a Fenda das Sombras.',
      'Semente do Primeiro Mundo (Sylvara): abrigado sob a Árvore Ancestral.',
      'Relíquia da Alvorada (Aetherion): preservada no Trono Celestial.',
    ],
  },
  {
    id: 'herois',
    number: '07',
    title: 'Os Heróis',
    status: 'Base do Jogo',
    lead: 'Os cinco personagens jogáveis oficiais confirmados para o elenco de Darkoria.',
    paragraphs: [
      'A jornada reúne Kael, Morvan, Lunara, Ryker e Theron diante do retorno das forças corrompidas. Cada herói cumpre uma função tática complementar integrada ao sistema de árvores de habilidades, evolução de partida, sinergia elementar com os dragões e bônus de legado global.',
      'Nota de transparência: este portal preserva os cinco heróis oficiais (Kael, Morvan, Lunara, Ryker e Theron) e distingue elementos narrativos expandidos dos dados técnicos internos do build hospedado em darkoria-rpg.vercel.app.',
    ],
    bullets: [
      'Kael — Guerreiro: linha de frente, combate corpo a corpo e resistência.',
      'Morvan — Mago: arcano sombrio, leitura de selos e controle tático.',
      'Lunara — Arqueira / Guardiã: precisão à distância, rastreamento e sustentação natural.',
      'Ryker — Assassino: ataques rápidos, alta mobilidade, dano explosivo e chance crítica elevada.',
      'Theron — Tanque (Vanguarda Blindada): alta defesa, controle de impacto e absorção de dano contra hordas e chefes.',
    ],
  },
  {
    id: 'regioes',
    number: '08',
    title: 'Regiões e Mapas',
    status: 'História Oficial',
    lead: 'Cinco grandes biomas, cada qual composto por cinco localidades nomeadas.',
    paragraphs: [
      'A estrutura cartográfica oficial de Darkoria totaliza 25 localidades interligadas, servindo como base para exploração, missões de história e descoberta dos ovos.',
    ],
    table: {
      headers: ['Região', 'Localidades Oficiais'],
      rows: [
        ['Região de Ignar', 'Vale das Cinzas, Floresta Rubra, Fortaleza Vulcânica, Desfiladeiro Flamejante, Cratera do Dragão'],
        ['Região de Glacius', 'Planície Congelada, Floresta dos Pinheiros, Lago dos Espelhos, Cidadela Glacial, Abismo do Inverno'],
        ['Região de Sylvara', 'Bosque Esmeralda, Pântano dos Sussurros, Vale das Cachoeiras, Templo das Raízes, Árvore Ancestral'],
        ['Região de Noxar', 'Campos da Desolação, Floresta Sombria, Cidade dos Mortos, Fortaleza do Abismo, Fenda das Sombras'],
        ['Região de Aetherion', 'Costa das Estrelas, Montanhas Celestiais, Ilhas Flutuantes, Templo da Eternidade, Trono Celestial'],
      ],
    },
  },
  {
    id: 'bestiario',
    number: '09',
    title: 'Monstros e Chefes',
    status: 'História Oficial',
    lead: 'A corrupção de Azrak transforma guardiões esquecidos e criaturas locais em ameaças letais.',
    paragraphs: [
      'O bestiário oficial divide os adversários em três escalões: criaturas ancestrais que habitam os biomas, guardiões corrompidos que protegem os caminhos dos ovos e o chefe supremo Azrak, o Devorador de Almas.',
    ],
  },
  {
    id: 'mecanicas',
    number: '10',
    title: 'Mecânicas de Jogo',
    status: 'Base do Jogo',
    lead: 'Pilares de experiência voltados à exploração narrativa, combate e progressão acessível em navegador e dispositivos Android.',
    paragraphs: [
      'O jogo em darkoria-rpg.vercel.app prioriza acesso direto pelo navegador, permitindo que jogadores acompanhem a jornada de RPG sem instalações pesadas.',
      'As diretrizes de design do universo estruturam a experiência em torno de: escolha de herói, exploração das regiões, enfrentamento de inimigos e coleta de relíquias relacionadas aos cinco dragões.',
    ],
  },
  {
    id: 'evolucao',
    number: '11',
    title: 'Evolução e Progressão',
    status: 'Visão de Futuro',
    lead: 'Arquitetura conceitual em cinco estágios para a jornada dos ovos até o despertar ancestral.',
    paragraphs: [
      'O sistema completo de evolução dos dragões foi projetado como o grande arco de progressão de longo prazo: Ovo Adormecido → Incubação → Nascimento → Draco Jovem → Dragão Ancestral Desperto.',
      'Funcionalidades avançadas de vínculo, árvore de habilidades draconianas e eventos mundiais de despertar pertencem ao roteiro de expansão futura do projeto.',
    ],
  },
  {
    id: 'equipamentos',
    number: '12',
    title: 'Sistema de Equipamentos',
    status: 'Visão de Futuro',
    lead: 'Conceito de forja, relíquias ancestrais e afinidade elemental alinhada a cada região.',
    paragraphs: [
      'O planejamento visual e funcional prevê três camadas de equipamentos coerentes com a fantasia sombria: armamento principal, proteção adaptada ao clima da região e relíquias ligadas aos fragmentos do selo.',
      'Nada neste Whitepaper promete economia especulativa ou itens artificiais — a progressão é centrada no mérito da exploração e na narrativa.',
    ],
  },
  {
    id: 'recompensas',
    number: '13',
    title: 'Sistema de Recompensas',
    status: 'Visão de Futuro',
    lead: 'Conquistas narrativas, títulos de expedição e desbloqueios cosméticos fiéis ao universo.',
    paragraphs: [
      'As recompensas planejadas priorizam valor simbólico e progressão clara: registros no códice de Darkoria, insígnias regionais, variações visuais de armadura inspiradas nos cinco dragões e acesso a capítulos avançados da campanha.',
    ],
  },
  {
    id: 'futuro',
    number: '14',
    title: 'Visão de Futuro do Projeto',
    status: 'Visão de Futuro',
    lead: 'Roteiro editorial e de desenvolvimento para consolidar Darkoria como um universo de fantasia duradouro.',
    paragraphs: [
      'O horizonte do projeto organiza-se em frentes claras e realistas, sem promessas desconectadas da execução técnica:',
    ],
    bullets: [
      'Consolidação da narrativa oficial e do acervo ilustrado de cada dragão e herói.',
      'Expansão gradual das regiões jogáveis a partir do núcleo disponível em darkoria-rpg.vercel.app.',
      'Aprofundamento do bestiário, batalhas de chefe e capítulos de diálogo.',
      'Melhoria contínua de desempenho em celulares Android e acessibilidade web.',
      'Publicação de novas edições revisadas deste Whitepaper à medida que o jogo evoluir.',
    ],
  },
  {
    id: 'temporada-2',
    number: '15',
    title: 'Temporada 2 — O Despertar dos Céus (já liberada)',
    status: 'Liberada',
    lead: 'A Temporada 1 e a Temporada 2 de DARKORIA já estão prontas e liberadas para jogar. A Temporada 3 já está em construção.',
    paragraphs: [
      'A Temporada 2, O Despertar dos Céus, já está pronta e liberada: Temporada 1 e Temporada 2 já podem ser jogadas, e a Temporada 3 está em construção como um novo mundo; o jogo atual seguirá recebendo melhorias.',
      'O continente novo O Despertar dos Céus, com 16 territórios, chefes territoriais, NPCs, recursos e segredos escondidos, faz parte da Temporada 2 liberada. Para entrar, será preciso concluir a Primeira Temporada (as 28 fases da campanha e a derrota de Azrak), e heróis, dragões, equipamentos e inventário continuarão com o jogador.',
      'Também estão em preparação 30 monstros inéditos, 84 fases secundárias em três atos e novos personagens da história, como Vaelor, o Arauto do Eclipse, a Arquimaga Seraphina e a Capitã Nyssa.',
      'O caminho é completar a Primeira Temporada e preparar herói e dragão para o Despertar dos Céus: concluída a Temporada 1, a Temporada 2 fica liberada para voar montado no dragão adulto.',
    ],
    bullets: [
      'Lançamento previsto: julho de 2027 (previsão, não data fechada).',
      'Em preparação: continente O Despertar dos Céus, com 16 territórios, chefes territoriais, NPCs, recursos e segredos.',
      'Requisito para entrar: concluir a Primeira Temporada (28 fases e a derrota de Azrak).',
      'Em preparação: 30 monstros inéditos, 84 fases secundárias em três atos e novos personagens da história.',
      'Até o lançamento: ligar, testar e equilibrar o conteúdo, com atenção ao desempenho em celular fraco.',
    ],
  },
];

// ---------------------------------------------------------------------------
// Sistemas já disponíveis no jogo (darkoria-rpg.vercel.app)
// ---------------------------------------------------------------------------

export interface GameSystem {
  id: string;
  title: string;
  description: string;
}

export const GAME_SYSTEMS: GameSystem[] = [
  {
    id: 'campanha',
    title: 'Campanha e Mapa-Mundi',
    description:
      'Explore as cinco regiões ancestrais pelo mapa-mundi, avance na campanha e enfrente as criaturas e chefes de cada domínio elemental.',
  },
  {
    id: 'multiplayer',
    title: 'Multiplayer',
    description:
      'Jogue conectado com outros caçadores de dragões: o mundo de Darkoria foi feito para ser vivido em grupo, direto do navegador.',
  },
  {
    id: 'guildas',
    title: 'Guildas',
    description:
      'Crie ou entre para uma guilda, organize-se com aliados e cresçam juntos rumo aos desafios mais difíceis do reino.',
  },
  {
    id: 'raids',
    title: 'Raids',
    description:
      'Enfrente chefes poderosos em batalhas de grupo que exigem estratégia, sincronia e o melhor equipamento da sua equipe.',
  },
  {
    id: 'pvp',
    title: 'Arena PvP',
    description:
      'Teste seu herói contra outros jogadores na arena e prove quem domina o campo de batalha de Darkoria.',
  },
  {
    id: 'inventario',
    title: 'Inventário e Equipamentos',
    description:
      'Colecione armas, armaduras e itens, monte o conjunto ideal para o seu estilo e fortaleça Kael, Lunara, Morvan, Ryker ou Theron.',
  },
  {
    id: 'loja',
    title: 'Loja',
    description:
      'Adquira itens, recursos e vantagens na loja do jogo para acelerar sua jornada pelos cinco domínios.',
  },
  {
    id: 'temporada',
    title: 'Temporada, Eventos e Passe de Batalha',
    description:
      'Participe das temporadas e dos eventos sazonais, complete missões e avance no passe de batalha em busca de recompensas.',
  },
];

// ---------------------------------------------------------------------------
// Atualizações do jogo — adicione novas entradas no topo da lista
// ---------------------------------------------------------------------------

export interface PatchNote {
  date: string;
  title: string;
  items: string[];
}

export const PATCH_NOTES: PatchNote[] = [
  {
    date: '2 de janeiro de 2027',
    title: 'DARKORIA liberado: Temporadas 1 e 2 para todos jogarem',
    items: [
      'O jogo não está mais em fase beta: as Temporadas 1 e 2 estão liberadas para todos jogarem grátis no celular.',
      'A Temporada 3 está em construção como um novo mundo; o jogo atual seguirá recebendo atualizações de melhoria.',
      'Nenhum progresso, conquista, herói ou dragão foi tocado.',
    ],
  },
  {
    date: '30 de dezembro de 2026',
    title: 'Lobby aprovado e vídeo principal novo no site',
    items: [
      'Lobby deitado aprovado: dragão maior e mais alto que o personagem, castelo visível ao fundo, título DARKORIA no topo bem visível e pés acima do botão JOGAR.',
      'A tela principal do site agora mostra o vídeo de verdade, com movimento real em 3 partes em sequência, no lugar das imagens estáticas.',
      'Suporte oficial: darkoria@gmail.com. Nenhum progresso, conquista ou dragão foi tocado.',
    ],
  },
  {
    date: '30 de dezembro de 2026',
    title: 'Lobby vivo: dragão respirando, fumaça e voo ao fundo',
    items: [
      'No celular deitado, o lobby mostra o herói de corpo inteiro menor, o dragão inteiro atrás e o castelo ao fundo, igual ao vídeo de referência.',
      'O mundo do lobby está vivo: respiração suave da cena, luz balançando nas asas do dragão, fumaça ao fundo e uma silhueta voando longe.',
      'Movimento leve para não travar o celular fraco, e desligado para quem prefere menos movimento.',
      'O suporte oficial do site agora é darkoria@gmail.com. Nenhum progresso, conquista ou dragão foi tocado.',
    ],
  },
  {
    date: '30 de dezembro de 2026',
    title: 'Lobby deitado em tela cheia, JOGAR da campanha e minimapa guiando',
    items: [
      'No celular deitado, o lobby agora ocupa a tela toda, com o herói no centro e o dragão aberto no canto, igual ao vídeo de referência.',
      'O botão JOGAR é a continuação da campanha: começa na Temporada 1 e as fases levam até a Temporada 3. A caçada rápida de 3, 5 e 10 minutos fica no Mais.',
      'O minimapa mostra o objetivo atual com losango dourado e seta guiando, e interrogação nos lugares ainda não explorados.',
      'Nenhum progresso, conquista ou dragão foi tocado.',
    ],
  },
  {
    date: '30 de dezembro de 2026',
    title: 'Lobby corrigido: tela limpa, atalhos principais e objetivo temporário',
    items: [
      'Lobby Trono de Guerra corrigido igual ao modelo aprovado, com título dourado inteiro e JOGAR proporcional no retrato e na paisagem.',
      'Tela limpa para ver o jogo: só atalhos principais na frente e o resto organizado no Mais.',
      'A caixinha do objetivo do dia aparece, some sozinha em poucos segundos com x para fechar, volta quando há prêmio e some ao terminar.',
      'Objetivo do dia e Desafio Final acessíveis no Mais. Nenhum progresso, conquista ou dragão foi tocado.',
    ],
  },
  {
    date: '30 de dezembro de 2026',
    title: 'Fechamento da Temporada 2: sopro pela boca, inimigos visíveis e objetivo fixo',
    items: [
      'O sopro do dragão montado agora nasce na boca dele e segue a direção da cabeça, no chão e voando.',
      'Inimigos e chefes em cena nunca ficam invisíveis na batalha.',
      'O objetivo da missão não some mais sozinho da tela e os textos do HUD não cortam.',
      'Resgatar missão com o servidor acordando tenta de novo automaticamente, sem duplicar recompensa.',
      'Lobby Trono de Guerra no ar junto neste pacote. Nenhum progresso, conquista ou dragão foi tocado.',
    ],
  },
  {
    date: '29 de dezembro de 2026',
    title: 'Novo lobby Trono de Guerra: herói protagonista e arco sobre o JOGAR',
    items: [
      'O lobby foi redesenhado no conceito Trono de Guerra: saíram as fileiras de botões dos lados, a barra de baixo, a placa da skin, o cartão grande e os avisos empilhados. Agora o herói e o dragão ocupam a tela, com o título DARKORIA dourado no topo.',
      'Seis atalhos em arco sobre o botão JOGAR: Passe, Skins, Missões, Diário, Temporada 2 e Mais — com nome visível e aviso quando há prêmio esperando. No celular deitado, o arco se abre três de cada lado do JOGAR e o Mundo Aberto vira um cartão à esquerda, sem cobrir o herói.',
      'O objetivo do dia virou uma pílula no topo: mostra o contrato de hoje, seus pontos de 100 e avisa em texto quando há prêmio pronto. Um toque abre o próximo passo com o portal direto e o Baú do Dragão, como antes.',
      'Todo o resto continua a no máximo dois toques no menu Mais: Loja, Inventário, Equipamento, Heróis, Dragões, Tesouros, Profissões, Ameaças e Eventos, Campanha, Online, Ranking, Mapa Mundial, Convide e ganhe, Ver skin, resumo do herói, conta, gráficos e suporte.',
      'Deitado, a arte do herói aparece inteira na altura da tela, com as laterais preenchidas pela própria arte do salão. No celular fraco o preenchimento fica leve; no forte, mantém o brilho. Nenhum progresso, ouro, cristal, dragão ou conquista foi tocado.',
    ],
  },
  {
    date: '29 de dezembro de 2026',
    title: 'Lobby corrigido em pé e deitado: nada sobrepondo nada',
    items: [
      'A placa da skin e o botão Ver skin saíram de cima do cartão do Baú do Dragão: agora vivem numa faixa própria no rodapé, sem cobrir o botão ABRIR nem o Mundo Aberto.',
      'No celular deitado, o cartão do objetivo do dia foi para a coluna esquerda e o herói voltou a aparecer inteiro no centro, como protagonista. Os botões laterais ficaram compactos e roláveis, sem corte.',
      'Os nomes dos botões laterais agora cabem dentro do botão, o título DARKORIA ganhou contraste de verdade sobre a arte e o indicador estranho de conta virou nível e XP claros.',
      'Celular de gama alta com gráfico perfeito: o preset Alto agora entra direto na escala de renderização de 150%, com sombras reais e efeitos completos na batalha e no mundo — e o celular fraco continua no modo leve automático, sem travar.',
    ],
  },
  {
    date: '29 de dezembro de 2026',
    title: 'Lobby com o herói como protagonista',
    items: [
      'A apresentação do lobby foi reorganizada a partir da foto no celular: o cartão do próximo passo e do Baú do Dragão ficou compacto, sem cobrir o herói e o dragão.',
      'A placa da skin, o botão Ver skin e a dica de girar ganharam faixas próprias, sem sobrepor a faixa de progresso nem cortar texto.',
      'O título DARKORIA ganhou contraste sobre a arte e nenhuma função saiu do lobby — Loja, Missões, Mundo Aberto, JOGAR e tudo o mais continua no lugar, mais fácil de tocar.',
    ],
  },
  {
    date: '29 de dezembro de 2026',
    title: 'Portal de entrada novo e abertura narrada, sem música esquisita',
    items: [
      'A tela de entrada ficou à altura do título: painel escuro premium com filete dourado, botão Continuar com Google grande e claro, Jogar como Convidado em dourado e selo de beta aberto. O login em si não mudou — sua conta e seu progresso continuam os mesmos.',
      'A abertura do jogo trocou a música procedural por narração: uma voz conta a história cena a cena, combinando com a legenda, e a cena só avança quando a fala termina. Botão Narração liga e desliga, e o Pular continua sempre à mão.',
      'E não é mais só foto com texto: névoa e feixe de luz se movem sobre a arte, os painéis de dragões e heróis deslizam devagar e as brasas sobem — sem arquivo de vídeo pesado, leve no celular fraco.',
    ],
  },
  {
    date: '29 de dezembro de 2026',
    title: 'Tela de resultado nova: cena pintada do herói na derrota e na vitória',
    items: [
      'A tela de fim de batalha deixou de ser um cartão escuro com ícone: agora abre com a cena pintada oficial do seu herói, com o resultado em letras grandes sobre a arte.',
      'Estatísticas em faixa clara, recompensas com arte pintada (a zerada nem aparece) e botões grandes fixos no rodapé, alinhados no celular em pé ou deitado.',
    ],
  },
  {
    date: '29 de dezembro de 2026',
    title: 'Crônicas dos Heróis: as histórias de Kael, Lunara e Morvan entraram no jogo',
    items: [
      'Os 15 capítulos aprovados já estão no Diário de Aventura, na aba Memórias dos Heróis: cinco para cada herói, contados a partir dos arcos e fragmentos que já existiam — Kael ligado a Ignar, Lunara a Glacius e Morvan a Noxar, tudo no mesmo universo.',
      'Andando pelo mapa, ao entrar na região de um capítulo aparece uma fala marcante do herói, uma única vez. O capítulo inteiro fica guardado na aba para ler ou ouvir a narração com a voz do aparelho, pausar e continuar quando quiser.',
      'História se conquista explorando: sem diamante, sem recompensa de poder e sem tocar no seu progresso — conquista nenhuma volta para trás.',
    ],
  },
  {
    date: '29 de dezembro de 2026',
    title: 'Crônicas dos Heróis: fundação das Memórias de Kael, Morvan e Lunara',
    items: [
      'O Diário de Aventura ganhou a aba Memórias dos Heróis: cinco capítulos para Kael, Morvan e Lunara, cada um ligado a um ponto Memória Antiga numa região do mundo.',
      'As histórias estão sendo escritas e só entram no jogo depois da aprovação do administrador — por enquanto cada capítulo aparece honestamente como aguardando aprovação, sem texto inventado.',
      'Quando um capítulo for aprovado, a narração com legenda e os botões de ouvir, pausar e pular já estão prontos, com a voz do próprio aparelho e sem custo.',
    ],
  },
  {
    date: '29 de dezembro de 2026',
    title: 'Pergaminho de Rastreio funciona e ritual exige achar o ovo',
    items: [
      'O Pergaminho de Rastreio era consumido e nada acontecia. Agora, ao ativar a bússola e entrar no mapa, o HUD mostra o nome do ovo, a distância em metros, a direção do ninho e o tempo restante.',
      'O ritual de despertar agora exige o ovo encontrado, como manda a Temporada 1: achar o ovo, chocar e ajudar a crescer. Sem ovo, o botão avisa “Ache o ovo primeiro” em vez de pular a jornada.',
      'Nenhum progresso foi tocado: ovo já encontrado, ritual já iniciado e dragão já desperto continuam exatamente como estavam.',
    ],
  },
  {
    date: '29 de dezembro de 2026',
    title: 'Conta de convidado protegida e progresso guardado no banco',
    items: [
      'Quem joga como convidado ganhou uma credencial secreta guardada no próprio aparelho: saber o nome/identificador de outro jogador não permite mais entrar na conta dele. Quem já jogava como convidado não perde nada — a proteção liga sozinha na primeira entrada.',
      'Skins premium, convites, registros de compra, eventos sazonais e punições do admin agora também vivem no banco de dados, não só na memória do servidor: reiniciar o servidor não apaga mais esses registros.',
      'Jogador novo agora é guiado direto para a primeira batalha da Campanha pelo cartão do lobby, em vez de cair num portal para região forte sem saber jogar.',
      'A equipe passou a medir o caminho de quem chega (abrir o jogo, entrar, primeira batalha) só com contagem agregada, sem nome, e-mail ou identificador — e dá para desligar nas Configurações.',
      'Nenhum progresso, ouro, cristal, dragão ou conquista foi tocado. A fase beta segue até a primavera de 2027.',
    ],
  },
  {
    date: '29 de dezembro de 2026',
    title: 'Guia Visível: o próximo passo agora fica no lobby, sem abrir menu',
    items: [
      'Antes, o guia do dia ficava escondido dentro de Missões. Agora o lobby mostra um cartão dourado com o seu próximo passo: o lugar novo para explorar hoje, a recompensa em ouro e cristais visível antes de ir e a barrinha de progresso.',
      'Um toque no botão IR AGORA abre o portal direto para a região do dia. Quando há prêmio pronto, o cartão avisa com ponto vermelho e um toque abre direto a tela de resgate, sem caçar menu.',
      'Dentro do mundo, uma seta dourada no HUD aponta a direção e a distância até o lugar do dia, e no mapa ele aparece marcado com o selo HOJE pulsante.',
      'Funciona em pé e deitado, leve no celular fraco e sem tocar no seu progresso: nenhuma conquista volta para trás.',
    ],
  },
  {
    date: '29 de dezembro de 2026',
    title: 'Exploração guiada: o Objetivo do dia aponta uma região nova, com portal direto',
    items: [
      'Tem muito lugar de Darkoria que quase ninguém explorou. Agora, no Objetivo do dia em Missões, o card Exploração do dia aponta uma região onde você ainda não pisou — muda a cada dia e nunca aponta lugar bloqueado.',
      'O card mostra o selo de lugar novo, o nível da região, o seu % no Diário de Exploração e quantas descobertas faltam para o próximo marco, com a recompensa em ouro e cristais visível antes de ir.',
      'Botão Portal direto leva você até o lugar do dia na hora, sem atravessar o mapa inteiro a pé — um destino novo por dia, sem atalho para varrer o mapa. No Diário de Exploração, a exploração abre no topo da tela e o mesmo portal do dia fica à mão.',
      'Os marcos do Diário continuam pagando uma vez só por região: 25%, 50%, 75% e 100% em ouro e cristais. Nenhum progresso foi tocado e nada volta para trás.',
    ],
  },
  {
    date: '29 de dezembro de 2026',
    title: 'Escala de renderização até 150%: imagem mais nítida para celular forte',
    items: [
      'Nas Configurações, a Escala de Renderização 3D ganhou a opção 150%, além de 75%, 100% e 125%: é a imagem mais nítida do jogo, feita para celular forte e PC.',
      'A escolha agora vale de verdade: antes o teto de qualidade cortava a escala acima de 100% no celular; agora 125% e 150% sobem a resolução real da cena.',
      'Proteção mantida: se o FPS cair, o jogo reduz a resolução sozinho até recuperar a fluidez, e o padrão continua 100% — quem não mexer, não sente diferença.',
    ],
  },
  {
    date: '29 de dezembro de 2026',
    title: 'Auditoria técnica geral: voz liberada, celular fraco mais leve e cache sob controle',
    items: [
      'A equipe fez uma auditoria técnica geral do jogo e do site para fechar a fase beta: servidor, banco, segurança, desempenho no celular fraco e uso real foram conferidos.',
      'O ditado por voz no chat estava bloqueado por um cabeçalho do próprio jogo; agora o microfone é liberado só para o DARKORIA, com o seu toque, e câmera e localização continuam desligados.',
      'No celular fraco, o modo automático agora economiza também no lobby, na abertura e no palco dos dragões — menos download, menos efeito pesado e imagem nítida.',
      'O cache do aplicativo ganhou teto para não encher o aparelho com versões antigas, e jogo e site ganharam robots e mapa do site de verdade para serem encontrados nas buscas.',
      'A proteção das conquistas ficou mais forte: uma falha de leitura do banco nunca mais grava por cima do progresso, e travas novas fecham atalhos de farm pela API sem mudar a recompensa de quem joga de verdade.',
      'A loja na web ficou honesta: sem compra real na beta, ela mostra “Em breve” em vez de botão Comprar. E o TikTok @darkoria.rpg entrou nos canais oficiais aqui do site.',
      'Nenhum progresso, ouro, cristal, dragão ou conquista foi tocado. A fase beta segue até a primavera de 2027, com correções em pacotes.',
    ],
  },
  {
    date: '29 de dezembro de 2026',
    title: 'Ferramentas gratuitas: ouvir missões, ditar no chat e relatar erro',
    items: [
      'Nas Missões, o botão Ouvir lê o Objetivo do dia em voz alta com a voz do seu aparelho — sem conta, sem assinatura e sem custo. Toque de novo para parar.',
      'No chat, onde o navegador suporta, o microfone escreve o que você fala. O texto aparece para você conferir antes de enviar, e o microfone só liga com o seu toque.',
      'Nas Configurações, Relatar erro copia um relato pronto com horário e aparelho para você enviar à equipe. Nada é enviado escondido e nenhum progresso é tocado.',
    ],
  },
  {
    date: '28 de dezembro de 2026',
    title: 'Abertura de cinema: movimento suave, legenda viva e título revelado',
    items: [
      'A abertura do jogo ganhou movimento de cinema: a câmera afasta revelando a cena, as cenas entram com uma névoa suave e tudo se move com aceleração macia, sem robô.',
      'A legenda agora aparece palavra por palavra, o título DARKORIA é revelado por uma máscara que abre e um grão leve de filme tira a cara de digital — sem embaçar nada.',
      'Na cena do Azrak, um tremor rápido de sombra marca a ameaça. No celular fraco, os efeitos desligam sozinhos e o botão Pular continua sempre à mão.',
    ],
  },
  {
    date: '28 de dezembro de 2026',
    title: 'Batalha nítida: imagem limpa, desfoque só no movimento rápido',
    items: [
      'A imagem da batalha estava embaçada na tela inteira e foi corrigida: parado, lutando ou montado no dragão no chão, a imagem fica nítida, sem borrão.',
      'O desfoque de movimento agora é bem leve e rápido, só quando você corre forte ou voa veloz montado — sem borrar a luta.',
      'O brilho dos efeitos também ficou mais contido, para a cena não lavar de branco. É só visual: nenhum progresso é afetado.',
    ],
  },
  {
    date: '28 de dezembro de 2026',
    title: 'Criadores de Darkoria: grave, poste e apareça no reino',
    items: [
      'Nova seção no site: a Lunara, elfa do jogo, vira a apresentadora oficial dos vídeos curtos, contando novidades e dicas do reino.',
      'Você também pode criar: grave um vídeo vertical de 15 a 60 segundos jogando, poste com a hashtag #DarkoriaRPG marcando @darkoria.rpg e comente a palavra DRAGÃO no post fixado.',
      'Os melhores vídeos são repostados no perfil oficial e os destaques da semana ganham prêmio dentro do jogo: ouro, cristais e skin só visual, nunca poder — sem promessa de dinheiro.',
    ],
  },
  {
    date: '28 de dezembro de 2026',
    title: 'Lobby cinematográfico: as técnicas do vídeo também na tela inicial',
    items: [
      'O lobby ganhou as técnicas gráficas de forma visível: cor de cinema (sombras azuladas e luz quente), halo de eclipse brilhando atrás do herói e feixes de luz atravessando o salão.',
      'O círculo de invocação vermelho agora pulsa com brilho aos pés do herói, o chão reflete como molhado e as brasas subindo ficaram maiores e mais brilhantes.',
      'Continua leve no celular fraco: são camadas simples sobre a arte pintada e, no modo eco, as partículas desligam. É só visual — nenhum progresso é afetado.',
    ],
  },
  {
    date: '28 de dezembro de 2026',
    title: 'Gráficos cinematográficos: noite viva, chão molhado e luz volumétrica',
    items: [
      'O mundo ganhou céu noturno de verdade: lua com halo, estrelas cintilando e clarão da cor de cada região no horizonte, com ambiente de reflexo combinando com o bioma (armadura, armas e chão molhado refletem a noite).',
      'Chão com relevo e poças molhadas: onde chove, o chão brilha e reflete o céu; terra e musgo continuam foscos. Cada região tem seu clima no ar: chuva nas florestas sombrias, brasas no vulcão e na masmorra, poeira nas ruínas e na caverna, neve no vale gelado e pólen brilhante nas florestas ancestrais e no templo celestial.',
      'Feixes de luz atravessando a cena, brilhos com bloom calibrado, cor cinematográfica (sombras azuladas, luz quente) e um motion blur bem leve quando você corre ou voa montado no dragão.',
      'No modo eco (celular fraco, como o Galaxy A25), o pesado desliga sozinho: sem céu/feixes/bloom/motion blur e partículas no mínimo, para o jogo continuar leve. Nenhum progresso, item ou conquista é afetado: é só visual.',
    ],
  },
  {
    date: '28 de dezembro de 2026',
    title: 'Tela de batalha organizada em pé e deitado',
    items: [
      'Em pé: os botões do dragão (ATQ, habilidade, TURBO, SALTO, VOAR e APEIA) agora ficam numa grade compacta no canto inferior direito, sem amontoar no meio da tela; o botão MONTAR fica colado logo acima dos botões de ataque.',
      'Deitado: os botões do dragão viram uma fileira só encostada embaixo, aproveitando a largura da tela e deixando o centro livre para ver a luta.',
      'O aviso Como jogar virou um botãozinho que abre e recolhe, sem ocupar o topo; o Chat saiu do caminho do joystick nos dois sentidos e os botões ficaram maiores para o dedo, sem perder nenhum botão ou função.',
    ],
  },
  {
    date: '28 de dezembro de 2026',
    title: 'Monte no dragão em qualquer lugar',
    items: [
      'Correção da montaria: masmorra, câmara fechada e santuário da campanha não bloqueiam mais o botão MONTAR, e a zona segura não força mais pouso.',
      'Com dragão adulto, monte, voe e ataque montado em qualquer lugar; apear continua com pouso seguro quando estiver voando.',
      'Lobby deitado ajustado: o herói aparece inteiro e grande, sem corte, com a tela preenchida atrás dos botões.',
    ],
  },
  {
    date: '28 de dezembro de 2026',
    title: 'Todo baú agora paga pela raridade: ouro, cristais e chance de skin',
    items: [
      'Regra nova em todos os baús do jogo: ao abrir qualquer baú, você recebe ouro e cristais (diamantes) garantidos e uma chance de skin, de acordo com a raridade do baú — quanto mais raro, mais ouro, mais cristais e mais chance.',
      'Vale para o Baú do Caçador (raro), Baú Arcano (lendário), baús do Passe de Batalha, Baú Dracônico de endgame (épico), Baú do Dragão do objetivo do dia (fica mais raro conforme as horas acumuladas) e Cofre Sombrio.',
      'A skin sorteada é só visual, nunca dá poder, e sai das skins que se ganham jogando. Se você já tiver todas, o prêmio vira cristais extras.',
      'Lobby deitado corrigido: a arte do herói agora preenche a tela inteira atrás dos botões, com o herói grande, sem vazio dos lados.',
    ],
  },
  {
    date: '28 de dezembro de 2026',
    title: 'Bestiário com retrato pintado de cada monstro',
    items: [
      'Cada monstro e chefe do Bestiário agora tem retrato pintado próprio, grande no cartão: das aranhas de lava e cristal aos chefes regionais e às criaturas clássicas como goblin, esqueleto e lobo sombrio.',
      'Varredura dos menus: os últimos emojis de moeda, ovo e presente viraram arte pintada ou texto claro.',
    ],
  },
  {
    date: '28 de dezembro de 2026',
    title: 'Jornada do dragão e Treinamento de Atributos com arte pintada',
    items: [
      'A Jornada do seu dragão saiu do só texto: cada etapa tem arte pintada própria — achar o ovo, chocar, ajudar a crescer, voar montado e destruir os inimigos montado, com selo de concluída e de você está aqui.',
      'O Treinamento de Atributos também: Ataque Dracônico, Resistência Ancestral, Velocidade de Voo e Poder Elemental com pintura própria em cada cartão, nível em destaque e custo com ouro e essência pintados.',
    ],
  },
  {
    date: '28 de dezembro de 2026',
    title: 'Nova música do lobby: O Despertar dos Cinco Dragões',
    items: [
      'O lobby ganhou trilha própria, composição original feita para o DARKORIA: orquestral sombria com coro, cordas tensas e tambores de guerra, em loop.',
      'A música começa ao tocar na tela, respeita o botão de som e o volume da música nas configurações, e não pesa no celular: toca direto no navegador, sem baixar arquivo.',
    ],
  },
  {
    date: '28 de dezembro de 2026',
    title: 'Cada item com a arte certa, Conquistas viram O Relicário e Exploração com pintura das regiões',
    items: [
      'Corrigido: Adagas Gêmeas do Véu e Arco Élfico das Névoas mostravam imagem de espada. Agora cada item da Loja, Inventário e Mercado tem arte pintada do tipo certo: adaga, arco, cajado, montante, escudo, elmo, botas, manoplas, manto, amuleto, anel, relíquia, calças, chave, escama, essência, pedra e selo.',
      'Conquistas modernizadas com o conceito O Relicário, criado com ajuda do Claude: cada conquista é uma medalha-relíquia com pintura central, aro de ferro, bronze, prata ou ouro, selo de cera e fita na cor da categoria.',
      'Títulos Equipáveis viraram placa gravada com selo de cera, e as recompensas das conquistas mostram ouro e cristal pintados.',
      'Lobby deitado novo, ideia do Claude: herói protagonista ocupando quase toda a altura, sem faixas largas no meio, só o JOGAR grande e colorido, título com contraste, laterais discretas, vinheta e luz de contorno — sem perder nenhuma função.',
      'Santuário da Skin corrigido: herói e dragão agora ficam em par, lado a lado na mesma cena, sem quadro flutuando no canto sobre a arte.',
      'Diário de Exploração novo: cada região da Temporada 1 e cada território da Temporada 2 com imagem pintada própria, marcos com arte de ouro e cristal, e território bloqueado em cinza com selo.',
    ],
  },
  {
    date: '28 de dezembro de 2026',
    title: 'Multiplayer e Ranking novos, lobby Santuário do Eclipse e mapa que reacende',
    items: [
      'O menu Multiplayer foi modernizado por completo: as 5 abas aparecem todas na tela, sem cortar, cada uma com sua arte pintada.',
      'O Ranking Global ficou bonito e claro, com pódio dourado para os 3 primeiros e retrato pintado de cada caçador. Nada de lixeira para jogador comum: remover entrada é só moderação do admin.',
      'Lobby Santuário do Eclipse, conceito criado com ajuda do Claude: halo dourado atrás do herói, botão Jogar mais quente e com brilho forte, laterais discretas com moldura dourada e no máximo 3 alertas.',
      'Mapa da campanha novo: o mundo corrompido reacende a cada capítulo concluído, com bioma pintado por região, rota curva dourada no que já foi vencido, névoa sobre o bloqueado e medalhões no lugar das bolinhas.',
      'Os capítulos aparecem todos sem cortar e a dificuldade ganhou selo com cor própria.',
    ],
  },
  {
    date: '28 de dezembro de 2026',
    title: 'Todos os menus modernizados com arte pintada',
    items: [
      'Varredura completa: Passe, Diário, Mapas, Campanha, Multiplayer, Crônicas, Bestiário, Santuário dos Dragões, Loja, Meus Dragões, Mapa do Mundo, Mochila, Profissões, Configurações e Convite ganharam banner pintado oficial.',
      'O Baú Dracônico agora mostra o baú pintado em destaque, prêmios com arte própria e marcos com retrato pintado de heróis e dragões.',
      'Nada de menu antigo só com texto e ícone: a pintura aprovada do jogo aparece em todas as telas.',
    ],
  },
  {
    date: '28 de dezembro de 2026',
    title: 'Santuário da Skin no lobby — arte pintada em destaque',
    items: [
      'O lobby principal mostra a skin aplicada: placa com o nome da skin equipada sobre a arte pintada e botão Ver skin.',
      'O botão abre o Santuário 2.5D: a pintura oficial do herói vestindo a skin em altar ritual, com halo e aura na cor da skin, brasas e respiração sutil — quanto maior a raridade, mais forte o brilho. O dragão em par aparece em arte pintada ao lado.',
      'Nada de modelo 3D blocado no lobby: a arte pintada aprovada e o giro 360 continuam os mesmos, e o santuário fecha de volta para a arte.',
      'A pintura está viva, com movimentos suaves nos dois: herói respirando, luz de capa e cabelo, brilho da arma, aura pulsando, brasas subindo e o dragão respirando ao lado — sem deformar a arte.',
      'Nas Missões, cada recompensa ganhou arte pintada própria: moedas, cristais, XP, essência e fragmentos, com baú pintado no botão Resgatar.',
    ],
  },
  {
    date: '28 de dezembro de 2026',
    title: 'Telas mais claras: arte visível e texto legível',
    items: [
      'A Oficina do Ferreiro, a Loja, as Missões, as Profissões e o Inventário ficaram mais claros, mantendo o clima dark fantasy: fundo um tom acima e texto fácil de ler no celular.',
      'A imagem de cada item ganhou halo de luz e brilho — espada, armadura, poção e materiais aparecem de verdade, sem sumir no fundo escuro.',
      'Na oficina, a arte de cada receita ficou maior e a descrição legível, para escolher o que forjar sem forçar a vista.',
    ],
  },
  {
    date: '28 de dezembro de 2026',
    title: 'Skins renovadas e coleção Juramentos Quebrados',
    items: [
      'Nenhuma skin aparece mais como ícone genérico nem retângulo colorido: na Loja e na tela de Skins, cada skin mostra a arte pintada oficial do herói ou do dragão vestindo as cores dela, com aura do tema e moldura da raridade.',
      'Nova coleção Juramentos Quebrados, criada com ajuda do Claude: Kael Regente das Cinzas, Lunara Viúva do Eclipse, Morvan Sineiro dos Sem Nome, Ryker Corsário da Maré Morta e Theron Santo Estilhaçado.',
      'Cada herói vem em par com um dragão de mesma cor e forma-chave — Ignar, Noxar, Sylvara, Glacius e Aetherion. Comprar a skin do herói libera a do dragão em par.',
      'Compra direta na Loja de Cristais, sem caixa de sorte. Skin é só visual, nunca poder — rosto, corpo e força ficam iguais.',
    ],
  },
  {
    date: '28 de dezembro de 2026',
    title: 'Arte pintada nas recompensas e nos itens',
    items: [
      'Começou a troca de ícone e emoji por desenho pintado: ouro e cristal do topo agora são arte dark fantasy, não símbolo.',
      'Cada dia do Calendário de 7 dias ganhou sua imagem (ovo, poção, armadura, ampulheta, espada, pergaminho e baú), e o Baú do Dragão aparece desenhado nas Missões.',
      'Prêmios do Passe de Batalha e recompensas do fim da partida também ganharam arte própria.',
      'Na Loja e no Inventário, os itens passaram a usar desenho pintado por tipo — espada, armadura, poção, baú, cristal e mais. É o primeiro pacote; os próximos trazem retratos do Bestiário, imagens das regiões e arte das skins.',
    ],
  },
  {
    date: '28 de dezembro de 2026',
    title: 'Calendário de 7 dias: O Despertar do Ovo',
    items: [
      'Novo calendário de login de 7 dias nas Missões, acima do Objetivo do dia: cada dia um prêmio fixo, visível desde o dia 1, sem sorte e sem pagar para ficar forte.',
      'Conta dias jogados, não consecutivos: faltar um dia não zera nem pune — você continua de onde parou, e o ovo nunca morre.',
      'Os prêmios ajudam no cuidado do ovo e nas profissões (Ferreiro, Alquimista e Caçador), com Ampulheta Astral para acelerar a eclosão.',
      'No dia 7, o título Guardião do Primeiro Sopro, 1.000 de ouro, 25 cristais e 2 Ampulhetas. Um resgate por dia, validado no servidor.',
    ],
  },
  {
    date: '28 de dezembro de 2026',
    title: 'Nova cara do site: a luz que resta',
    items: [
      'O site ganhou a identidade “a luz que resta”: fundo quase preto azulado, texto cor de osso, âmbar de brasa nos botões, violeta para a magia, névoa e brasas leves no topo e o símbolo do eclipse rachado.',
      '“A última luz não vai se salvar sozinha.” — a página abre com o vídeo de 60 segundos e o botão Jogar agora, e segue na ordem: o que você faz no jogo, o mundo, os heróis, os dragões e as novidades.',
      'Nada se perdeu: fase beta até a primavera de 2027, links oficiais, perguntas frequentes e novidades continuam no site. No fim, a chamada: “A noite já começou. Você vem?”',
    ],
  },
  {
    date: '28 de dezembro de 2026',
    title: 'Página inicial nova: vídeo, frase e botões grandes',
    items: [
      'A página inicial abre com o vídeo de 60 segundos do DARKORIA e a frase da jornada: “Ache o ovo. Crie seu dragão. Voe montado nele.”',
      'Botões grandes logo no topo: Jogar grátis no navegador, Android para instalar como aplicativo e PC na lista de espera para depois da fase beta.',
      'Nova seção de perguntas frequentes respondendo sobre a fase beta até a primavera de 2027, Android, PC, iPhone, progresso e onde relatar erros.',
    ],
  },
  {
    date: '28 de dezembro de 2026',
    title: 'DARKORIA também no Game Jolt, IndieDB e IGDB',
    items: [
      'O DARKORIA ganhou página no Game Jolt: gamejolt.com/games/darkoria/1139830 — dá para conhecer e jogar por lá também, em fase beta.',
      'Também estamos no IndieDB (indiedb.com/games/darkoria-a-lenda-dos-5-dragoes) e no IGDB (igdb.com/games/darkoria-a-lenda-dos-5-dragoes), os diretórios onde o mundo descobre jogos novos.',
      'E continuamos no itch.io (darkoria.itch.io) e no Instagram @darkoria.rpg, com artes, bastidores e avisos rápidos.',
      'Todos os links oficiais estão na página inicial do site, na seção “Também estamos nesses lugares”.',
    ],
  },
  {
    date: '28 de dezembro de 2026',
    title: 'DARKORIA em fase beta até a primavera de 2027',
    items: [
      'O jogo está em fase beta: já dá para jogar grátis no celular, sem baixar, e o progresso conquistado fica guardado na conta.',
      'A previsão de término da fase beta é a primavera de 2027. Até lá, o jogo continua recebendo atualizações e correções a partir do retorno dos jogadores.',
      'O poster oficial da fase beta entrou na página inicial do site, com o selo FASE BETA e a previsão até a primavera de 2027.',
      'Na fase beta, personagens, dragões, mapas ou funcionalidades podem apresentar problemas temporários; correções e melhorias entram em atualizações contínuas.',
      'O progresso dos jogadores é protegido e manutenções serão comunicadas, sem promessa de preservação absoluta. Na página inicial há botão para relatar erros e sugerir melhorias.',
      'A apresentação segue três etapas: Identificação (atual), Após validação e Lançamento oficial.',
    ],
  },
  {
    date: '28 de dezembro de 2026',
    title: 'Dragão soltando fogo pela boca — e botão MONTAR de volta',
    items: [
      'O dragão voltou a atacar de verdade: sopro em leque saindo da boca, na cor de cada raça, acompanhando no chão, montado no chão e voando.',
      'Botão ATQ montado com mira no inimigo mais próximo e cone de dano maior; segurando o ATQ, o sopro repete. Cada raça aplica seu efeito: Ignar queima, Glacius gela, Sylvara envenena, Noxar marca e Aetherion sopra luz dourada.',
      'O botão MONTAR ficou maior e sempre visível com dragão adulto, no mundo aberto e na batalha, acima dos outros botões — sem sumir atrás do arco de habilidades.',
    ],
  },
  {
    date: '28 de dezembro de 2026',
    title: 'Conquista nunca volta: heróis e progresso protegidos no salvamento',
    items: [
      'Corrigido o salvamento que podia apagar heróis desbloqueados: nuvem antiga ou aparelho atrasado não sobrescreve mais o que você já conquistou.',
      'Heróis, dragões, ovos, nível, campanha, exploração, skins, passe de batalha e profissões agora só avançam ao mesclar aparelho e nuvem — conquista nunca volta para trás.',
      'Desbloqueio feito pelo admin fica guardado no banco do servidor e só é confirmado depois de aplicado ao perfil.',
    ],
  },
  {
    date: '27 de dezembro de 2026',
    title: 'Loja unificada: agora são só 2 comércios',
    items: [
      'A Loja de Darkoria e a Loja de Cristais viraram uma tela só, a Loja, com abas Loja e Cristais — um botão só no lobby.',
      'O Mercado entre jogadores continua em Profissões: anunciar e comprar de outros jogadores, só em ouro.',
      'Nada foi removido: comprar, vender, recompra, forja, baús, heróis, bônus diário e premium continuam, agora em abas.',
    ],
  },
  {
    date: '27 de dezembro de 2026',
    title: 'Loja e Mercado sem bagunça: cada um com seu papel',
    items: [
      'A palavra Mercado agora é só do mercado entre jogadores. A tela de itens do jogo é a Loja (preço fixo em ouro/cristais) e a premium virou Loja de Cristais.',
      'Na Loja tem botão direto para o Mercado entre jogadores, e em Profissões tem botão direto para a Loja — com a explicação de cada um no topo da tela.',
      'Nada foi removido: comprar, vender, forja, baús, heróis e bônus diário continuam na Loja; anunciar e comprar de outros jogadores continua no Mercado, só em ouro.',
    ],
  },
  {
    date: '27 de dezembro de 2026',
    title: 'Mercado entre jogadores: anuncie, venda e compre de outros jogadores',
    items: [
      'Chegou o mercado entre jogadores em Profissões: anuncie material ou item fabricado com o seu preço em ouro, com imagem do item, e outros jogadores compram de você.',
      'O ouro da venda entra na sua conta mesmo se você estiver offline — ao entrar, o jogo avisa o que vendeu e por quanto. Anúncio dura 7 dias; cancelar ou expirar devolve o item.',
      'Limites diários claros nas profissões para ninguém farmar ouro infinito: 30 coletas, 20 fabricações e 3.000 de ouro por dia na venda direta, resetando à meia-noite. Vender para outro jogador não tem teto de ouro.',
      'Estoque, anúncios e limites são conferidos no servidor: ninguém duplica item nem ouro, e você não compra o próprio anúncio.',
    ],
  },
  {
    date: '27 de dezembro de 2026',
    title: 'Evolução destravada: herói, dragões e Aetherion alcançáveis',
    items: [
      'A curva de XP da conta ficou justa: chegar ao nível 25 para o ritual do Aetherion agora cabe em dezenas de partidas, não em meses.',
      'Ouro dos rituais dos dragões cortado em cerca de 60% (Aetherion de 120 mil para 40 mil) e as fontes dos materiais agora dizem a verdade: elites, mini-chefes e chefes.',
      'Heróis e Meus Dragões mostram quantos XP faltam para o próximo nível; o guia Como evoluir em Missões foi corrigido e o fragmento de partida não some mais.',
    ],
  },
  {
    date: '27 de dezembro de 2026',
    title: 'Auditoria de uso: tudo que entrou, agora é usado de verdade',
    items: [
      'Profissões entraram no Objetivo do dia: contrato de oficina/feira na rotação diária — coletar, fabricar, usar ou vender avança pontos, XP do Passe e skins.',
      'Item fabricado tem uso real: lâmina, armadura, manto e sela viram equipamento na mochila para equipar; poção e elixir são consumidos e dão XP da conta. Vender no mercado continua.',
      'Lobby com o celular deitado: a lateral de botões não corta mais Missões e Campanha — agora rola e todos ficam alcançáveis.',
    ],
  },
  {
    date: '27 de dezembro de 2026',
    title: 'Imagens dos itens no mercado e nas profissões',
    items: [
      'Cada item do mercado agora tem imagem pintada dark fantasy: Lâmina Forjada, Armadura Forjada, Poção de Vida, Elixir do Dragão, Manto do Caçador e Sela de Dragão.',
      'Os materiais também ganharam imagem: Minério Sombrio, Erva Lunar e Couro de Dragão, ao lado da quantidade que você tem.',
      'Abra Profissões no lobby para ver os itens, fabricar e vender por ouro do jogo.',
    ],
  },
  {
    date: '27 de dezembro de 2026',
    title: 'Profissões e Mercado: ferreiro, alquimista e caçador',
    items: [
      'Chegaram as profissões: botão Profissões no lobby. Colete material, fabrique e venda no mercado por ouro do jogo.',
      'Ferreiro minera e forja lâmina e armadura; Alquimista colhe ervas e faz poção e elixir do dragão; Caçador junta couro e fabrica manto e sela de dragão.',
      'Cada profissão sobe de nível com XP de coletar e fabricar, liberando receitas melhores que vendem por mais ouro.',
    ],
  },
  {
    date: '27 de dezembro de 2026',
    title: 'Pipeline profissional 3D: auditoria e DARKORIA 3D Studio',
    items: [
      'Auditoria completa dos personagens e dragões 3D atuais: medimos os 26 modelos reais do jogo (formato, texturas, animações e desempenho no Android).',
      'Novo padrão obrigatório dark fantasy realista: proibido visual de blocos; modelo novo só entra com anatomia realista, materiais PBR, skinning de verdade e todas as animações (incluindo esquiva do herói e rugido do dragão).',
      'Painel 3D Studio para a equipe: importar modelo, girar e inspecionar por todos os lados, testar animações, comparar versões e aprovar ou reprovar com histórico — sem tocar em contas, progresso ou inventário.',
      'Correção de modelos que às vezes não apareciam na primeira cena do jogo.',
    ],
  },
  {
    date: '27 de dezembro de 2026',
    title: 'Skins dos heróis e dragões + Passe de Batalha com sentido',
    items: [
      'Chegaram as skins: 3 para cada herói e 1 para cada dragão, mudando cor, brilho e detalhe — nunca corpo, rosto nem força. Skin é só visual, sem poder.',
      'Como ganhar jogando: some 100 pontos nos contratos do Objetivo do dia e libere Kael Magma, Lunara Gelo, Morvan Névoa, Ryker Veneno e Theron Amanhecer. As outras vêm do Passe de Batalha, incluindo skins de dragão que combinam (Ignar Magma com o Kael, Glacius Gelo com a Lunara).',
      'Equipe na tela nova Skins, no botão da lateral do lobby: a skin aparece no lobby (arte pintada com o tingimento dela), no perfil, na batalha, no mundo aberto e no dragão companheiro.',
      'Passe com sentido: os contratos do Objetivo do dia agora também dão XP do passe, sem trabalho extra. A trilha grátis tem ouro, cristais, material, cuidado do ovo -12h e skins; a premium tem skins combinando, emote, título e, no nível 30, o conjunto raro Soberano da Temporada 1, que não volta na próxima temporada.',
      'Sem compra real e sem caixa de sorte: o passe premium é desbloqueado com cristais ganhos jogando (loja com dinheiro real: em breve), e cada nível mostra exatamente o prêmio.',
    ],
  },
  {
    date: '26 de dezembro de 2026',
    title: 'Celular fraco mais leve: resolução que cai de verdade quando o jogo pesa',
    items: [
      'Corrigida a resolução adaptativa: em celular de tela muito nítida ela não baixava de verdade e o jogo travava mesmo na resolução baixa. Agora, se o FPS cai, a resolução cai junto até o jogo respirar — e volta a subir quando há folga.',
      'Preset econômico mais leve: menos luzes e efeitos, textura do terreno menor, menos monstros e partículas ao mesmo tempo e HUD/minimapa mais espaçados.',
      'O Aetherion continua brilhando no celular fraco, com partículas e auréola douradas.',
      'No celular forte, o visual continua o mesmo.',
    ],
  },
  {
    date: '26 de dezembro de 2026',
    title: 'Asas batendo de verdade, tela limpa montado e monstros com corpo',
    items: [
      'Os dragões agora batem as asas de verdade no jogo: parado no chão a batida é lenta e visível, andando é média e voando/montado é forte. O Aetherion bate mais amplo que os outros.',
      'Montado no dragão, os botões do personagem somem para a tela ficar limpa: ficam só os botões do dragão. Ao apear, os botões do personagem voltam.',
      'Botão ATQ do dragão montado: sopro em cone à frente que destrói quem estiver no caminho, no chão e voando.',
      'Monstros de longe não são mais cones amarelos: cada tipo aparece com corpo, cabeça, patas e cauda ou asas, nas cores do tema.',
    ],
  },
  {
    date: '26 de dezembro de 2026',
    title: 'Auditoria fechada: monstros da Temporada 2 no lugar certo e 84 fases jogáveis',
    items: [
      'Os 30 monstros inéditos da Temporada 2 agora vivem no território do seu tema e nível: lobo e sentinela de gelo nas Cristas de Kryonis, salamandra e colosso de fogo no Abismo do Magma, espectro e sanguessuga no Pântano — dois por território de combate, nenhum na Capital segura.',
      'O chefe territorial não persegue mais quem acabou de chegar pelo teleporte: os chefes nascem longe do obelisco Zaap e a chegada é área segura.',
      'XP bônus não some mais ao atravessar portal: o XP acumulado acima do limite, a escolha de evolução aberta e o XP/ouro ainda no chão atravessam com você, sem duplicar.',
      'As 84 fases secundárias da Temporada 2 ganharam rota: na Campanha, aba “Temporada 2 · 84 Fases”, com progresso, botão Continuar Temporada 2 e recompensa ao concluir cada fase.',
    ],
  },
  {
    date: '26 de dezembro de 2026',
    title: 'Sem cair no login ao descer o dedo — e você volta de onde estava',
    items: [
      'Descer o dedo no jogo não atualiza mais a página: o gesto de atualizar foi bloqueado durante a partida, sem quebrar joystick, botões nem a rolagem dos menus.',
      'Se a página recarregar mesmo assim, você volta de onde estava: mesmo mapa e lugar, personagem, dragão, vida e progresso da sessão — sem cair na tela de login nem no lobby.',
      'Botão grande CONTINUAR A JORNADA no topo da campanha, levando direto para a próxima fase, sem precisar procurar.',
      'Tela em geral mais clara: lobby e jogo com mais luz e cor, personagens e botões mais legíveis, mantendo o clima sombrio de Darkoria.',
    ],
  },
  {
    date: '26 de dezembro de 2026',
    title: 'Aetherion premium: asas batendo, brilho dourado e poderes que só ele tem',
    items: [
      'Todos os dragões agora batem as asas de verdade na batalha e no mundo aberto — parado, voando e montado. O Aetherion, dragão mítico e premium, bate mais amplo e mais rápido que os outros.',
      'Brilho dourado de verdade: aura, partículas luminosas e luz própria acompanham o Aetherion, até no preset econômico do celular fraco. Auréola solar sempre visível.',
      'Poderes próprios que nenhum outro dragão tem: Sopro de Luz Dourada pela boca em cone à frente e Chuva de Lanças Solares sobre os inimigos próximos, além das habilidades dele já conhecidas.',
      'Bem mais forte para destruir tudo: dano, crítico e velocidade de voo bem acima dos outros quatro dragões. É a recompensa de quem conquistou o mais difícil: nível 25, 3 outros dragões despertados e 14 dias para chocar.',
    ],
  },
  {
    date: '26 de dezembro de 2026',
    title: 'Parado no enxame agora é perigoso — e dragão adulto bem maior que o herói',
    items: [
      'Quem fica parado sem dar nenhum comando no meio dos inimigos não está mais seguro: depois de um aviso “MEXA-SE!”, o dano do enxame cresce, a regeneração pausa e o combate automático para — ficar parado cercado derruba em segundos. Quem joga, se mexe e esquiva não sente nada: qualquer comando zera a pressão na hora.',
      'O dragão adulto cresceu na tela de jogo: filhote pequeno, jovem médio, adulto bem maior que o herói, ancestral e lendário ainda maiores, impondo respeito na batalha e no mundo aberto, sem tampar a tela.',
    ],
  },
  {
    date: '26 de dezembro de 2026',
    title: 'Presença online sem duplicar: você aparece uma vez só',
    items: [
      'A tela Multiplayer Online não lista mais o mesmo caçador duas vezes: a mesma conta em duas abas ou aparelhos, ou com uma sessão antiga ainda aberta, agora conta uma vez só na lista e no contador de conectados — vale a sessão mais recente.',
      'Sessão antiga sem sinal de vida também não fica contando como online.',
    ],
  },
  {
    date: '26 de dezembro de 2026',
    title: 'Lobby com o rosto do herói livre: progresso numa faixa no rodapé',
    items: [
      'A Jornada do Dragão, o Objetivo do dia e o % explorado saíram de cima do personagem: antes ficavam empilhados sob o título, na testa do herói. Agora são uma faixa compacta de uma linha no rodapé do lobby, acima dos botões de jogar.',
      'Rosto e dragão livres no centro, em pé e deitado. Os três atalhos continuam a um toque: Jornada e exploração abrem o Diário, Objetivo abre as Missões.',
    ],
  },
  {
    date: '26 de dezembro de 2026',
    title: 'A Jornada do Dragão: ache o ovo, choque, faça crescer e voe na Temporada 2',
    items: [
      'A estratégia do DARKORIA agora está no centro do jogo: na Temporada 1 você acha um ovo de dragão, choca, cuida e ajuda o dragão a crescer; na Temporada 2, com o dragão adulto, você voa com ele e destrói seus inimigos. No lobby e no Diário, a Jornada do Dragão mostra suas 5 etapas, o % e exatamente o que falta.',
      'Novo Objetivo do dia, no topo da tela de Missões: 3 contratos curtos das cidades por dia, barra de 100 pontos com prêmios em 40, 70 e 100, e o Baú do Dragão, que acumula recompensas enquanto você está fora (até 12h). Perder um dia não pune: amanhã chegam contratos novos.',
      'Tempo para chocar por raça, em dias: Ignar (Raro) 1 dia, Glacius e Sylvara (Épico) 3 dias, Noxar (Lendário) 7 dias e Aetherion (Mítico) 14 dias. A contagem aparece na tela dos ovos e no Diário, cuidar do ovo todo dia acelera -12h e perder um dia não pune. Quem já tinha ovo pronto ou ritual andando não perdeu nada.',
      'Portal usado apaga: ao atravessar um portal de travessia, ele apaga para você por 3 horas e depois reacende sozinho. O jogo avisa antes de atravessar e mostra a contagem no portal apagado — volte pelo Zaap ou por outro portal. Nunca fica sem saída.',
    ],
  },
  {
    date: '26 de dezembro de 2026',
    title: 'Portais de travessia modernizados: arco de pedra, runas e vórtice',
    items: [
      'Os portais entre regiões e cidades ganharam cara de portal mágico de verdade: arco de pedra com runas brilhantes e pedra-chave, pilares com cristal flutuante e plataforma em degraus — nada de círculo escuro com seta no chão.',
      'No meio do arco gira um vórtice de energia na cor do destino, com partículas subindo e anel rúnico girando no chão, legível de cima e de lado. O nome do destino continua flutuando acima do arco.',
      'Vale para todos os portais da Temporada 1 e da Temporada 2, leve no celular fraco: no preset econômico, menos partículas e runas.',
    ],
  },
  {
    date: '26 de dezembro de 2026',
    title: 'Diário de Exploração: % por mapa, objetivo atual e prêmios por marco',
    items: [
      'Agora o jogo mostra quanto você já explorou de cada mapa: % geral e % por região da Temporada 1 e por território da Temporada 2, no botão DIÁRIO do lobby, aba Exploração.',
      'Conta só coisas únicas que não se repetem: lugares visitados, Zaaps desbloqueados, moradores conhecidos, missões de exploração, segredos descobertos e chefes territoriais derrotados. O diário mostra o que ainda falta em cada mapa, com dica sem entregar o segredo.',
      'No lobby, na faixa de progresso do rodapé, aparece sempre o objetivo atual com o próximo passo claro — o jogador nunca fica sem saber o que fazer. Marcos de 25%, 50%, 75% e 100% de cada mapa pagam ouro e cristais, uma vez só.',
    ],
  },
  {
    date: '26 de dezembro de 2026',
    title: 'Tela preta se recupera sozinha e pedra não some mais de perto',
    items: [
      'Se a tela apagar no meio da luta ou depois de derrotar um chefe, o jogo percebe em menos de meio segundo e se recupera sozinho: sai do efeito de brilho, restaura câmera, luzes e fundo e, se precisar, reconstrói o cenário — sem ficar preto por segundos.',
      'A pedra grande só fica translúcida quando está de fato entre a câmera e o jogador tampando a vista. Chegar perto ou ficar ao lado dela não faz mais a pedra sumir.',
    ],
  },
  {
    date: '26 de dezembro de 2026',
    title: 'Chefe fora da pedra, sem tela preta, obelisco legível e caminho de pedra',
    items: [
      'O chefe territorial não entra mais dentro das rochas do cenário: rochas de obsidiana, picos, cristais de gelo, árvores e obeliscos da Temporada 2 agora têm colisão no mesmo ponto do visual, para chefe, monstros e jogador — deslizando pela borda, sem travar a perseguição.',
      'Pedra ou árvore grande entre a câmera e o jogador fica transparente, então a tela não fica preta no meio da luta. O chefe territorial também ganhou silhueta de titã, com corpo, cabeça e braços na cor do elemento, em tamanho que não engole a câmera.',
      'O Obelisco Zaap ficou legível visto de cima, com pedra mais clara e cristal proporcional, e os caminhos da Temporada 2 ganharam calçamento de pedra de verdade, sem a faixa roxa plana.',
    ],
  },
  {
    date: '26 de dezembro de 2026',
    title: 'NPCs com corpo de personagem de verdade: sem cone nem anel gigante',
    items: [
      'O Lorde Valen e os outros NPCs deixaram de parecer um cone dourado com anel brilhante no chão. Agora têm corpo de personagem: pernas com botas, tronco com armadura e ombreiras, braços, cabeça com cabelo visível e a cor própria de cada um, na mesma altura do herói e em pé no chão, sem pedestal.',
      'O anel no chão ficou discreto, do tamanho dos pés, e o nome flutua logo acima da cabeça. Cajado com lanterna agora é só do guia; mercador leva bolsa e os demais, espada na cintura.',
      'Vale para Valen, Seraphina, Korgath, Lyra, Nyssa, Vaelor, Eldrin e todos os NPCs das cidades, na Temporada 1 e na Temporada 2. O quadro de missões ganhou cara de quadro, com postes e painel de madeira.',
    ],
  },
  {
    date: '26 de dezembro de 2026',
    title: 'Obelisco Zaap modernizado: pedra alta, runas e feixe de luz',
    items: [
      'O portal Zaap deixou de ser um anel brilhante flutuando com um cone embaixo. Agora é um obelisco de verdade: base em degraus de pedra com filete dourado, fuste alto e pontudo com ponta dourada, runas brilhantes descendo pelas faces e um cristal flutuando no topo.',
      'Um anel de energia gira ao redor do obelisco e um feixe de luz sobe para o céu, para enxergar o portal de longe. Vale para todos os Zaaps, na Temporada 1 e na Temporada 2 — o nome do portal flutua acima do cristal.',
      'A base do obelisco agora barra a passagem, sem bloquear o uso: encoste e toque em Viajar (Zaap) como antes. Em celular fraco, o preset econômico reduz os efeitos.',
    ],
  },
  {
    date: '26 de dezembro de 2026',
    title: 'Mercado com cara de mercado, parede que barra e NPCs com corpo',
    items: [
      'O Mercado Central da Capital Ancestral ganhou barracas de verdade: duas fileiras frente a frente com toldo listrado inclinado, balcão, caixas, barris, mercadorias coloridas, lampião, bandeira e bandeirinhas no corredor, ao redor da Mercadora Seraphina. Os demais mercadores da Temporada 2 e o Mercador Eldrin, na Bastilha, também ganharam barracas.',
      'Ninguém atravessa mais construção: castelo, torres, hospedaria, farol, zigurate, obeliscos, colunas e barracas agora barram o personagem (e o voo montado), deslizando pela parede sem travar em quina.',
      'Os NPCs das cidades ganharam corpo de personagem com cores próprias e nome flutuante — nada de cone escuro no lugar do Lorde Valen e dos outros.',
    ],
  },
  {
    date: '26 de dezembro de 2026',
    title: 'Temporada 2 em andamento: monstros inéditos e personagens novos no continente',
    items: [
      'Começamos a ligar a Temporada 2 — O Despertar dos Céus (lançamento previsto para julho de 2027). Os monstros inéditos do novo continente agora aparecem de verdade nos territórios: Salamandra de Basalto, Colosso de Escória, Águia da Tempestade Alta, Grifo dos Penhascos e outros, cada um com nome, cor do seu elemento e força própria — os lendários são raros, grandes e valem muito XP.',
      'Os personagens novos também entraram no mundo: Lorde Valen na Capital Ancestral, Arquimaga Seraphina, Marechal Korgath, Anciã Lyra, Capitã Nyssa e Vaelor, o Arauto do Eclipse, estão nos seus territórios para conversar.',
      'Para entrar no continente, conclua a Primeira Temporada (28 fases e a derrota de Azrak) e toque em Temp. 2 no lobby. Suas 84 fases secundárias seguem em preparação.',
    ],
  },
  {
    date: '26 de dezembro de 2026',
    title: 'Monstros bem mais fortes, recompensas maiores',
    items: [
      'Os monstros comuns e elites ficaram bem mais fortes: mais vida, mais dano e um pouco mais de velocidade, escalando com o poder da sua conta. Quem está começando continua conseguindo jogar, e nenhum golpe sozinho derruba você.',
      'A recompensa acompanha: mais XP e mais moedas por monstro derrotado.',
    ],
  },
  {
    date: '26 de dezembro de 2026',
    title: 'Perfil e Heróis com arte pintada: sem modelo 3D feio na vitrine',
    items: [
      'A tela Perfil do Caçador e a tela de Heróis mostravam o modelo 3D procedural, de blocos, que não se parecia com a arte oficial. Agora a vitrine usa a mesma arte pintada do lobby, com o herói no círculo de invocação e o dragão negro atrás.',
      'Arraste para girar o herói em 360° com as artes de ângulo, ou use os botões Frente, Lado, Costas e Girar 360°. O dragão ativo aparece em arte no selo da vitrine.',
      'O 3D continua só dentro da batalha e do mundo aberto.',
    ],
  },
  {
    date: '26 de dezembro de 2026',
    title: 'Mapas sem papéis brancos: calçamento de pedra, piso claro e árvores vivas',
    items: [
      'Terceira correção visual dos mapas, a partir da foto da cidade: as lajes soltas e claras que pareciam papéis brancos espalhados pelo chão viraram calçamento de pedra contínuo e alinhado nos caminhos, com tom médio de cada região.',
      'O piso de todos os mapas ficou mais claro e limpo, com juntas suaves, e as árvores da cidade e das florestas ganharam verde vivo.',
      'Tudo continua leve e instanciado, sem pesar no celular fraco.',
    ],
  },
  {
    date: '26 de dezembro de 2026',
    title: 'Mapas com centro limpo: sem discos no chão nem cogumelos gigantes',
    items: [
      'Segunda correção visual dos mapas, a partir da foto de um jogador: os discos roxos e rosas que pareciam tampas no chão saíram do meio da arena. Agora o centro fica limpo e legível para lutar, e o enfeite fica nas bordas, como nas prévias aprovadas.',
      'Os cogumelos ficaram pequenos e só nas bordas; o cogumelo gigante das regiões também encolheu e foi afastado do centro. As lajes do piso ficaram retangulares, só nos caminhos e no anel, com juntas suaves e sem veios brancos pelo chão.',
      'As urnas ganharam cor de pedra e dourado discreto. A correção deixa o jogo ainda mais leve em celular fraco, com menos objetos decorativos.',
    ],
  },
  {
    date: '26 de dezembro de 2026',
    title: 'Mapas corrigidos: cogumelos de verdade e piso sem veios exagerados',
    items: [
      'Na primeira versão dos mapas novos, as manchas do chão e os cogumelos ficaram grandes demais, parecendo discos roxos espalhados pela arena. Corrigimos: agora os cogumelos são pequenos, com caule visível e chapéu arredondado, em cachos nas bordas e perto dos obstáculos.',
      'As manchas de musgo viraram montinhos baixos com a cor misturada à pedra, as lajes ficaram menores e mais escuras, e as fissuras luminosas do piso ficaram finas e discretas, sem faixas claras exageradas.',
      'A correção também deixa o jogo mais leve em celular fraco, com menos objetos decorativos no preset econômico.',
    ],
  },
  {
    date: '26 de dezembro de 2026',
    title: 'Mapas novos: pátio calçado, escadas e cores vivas por região',
    items: [
      'As arenas de batalha e o mundo aberto ganharam o estilo das prévias aprovadas: piso de pedra desenhado com lajes grandes e juntas visíveis, caminhos e anel calçado ao redor do selo central.',
      'Cada mapa agora tem bordas de pedra, escadas e terraços nos portões, manchas vivas de grama e musgo e objetos espalhados por bioma: cogumelos coloridos, urnas, colunas caídas, estandartes e cristais — mantendo a identidade sombria vermelho e roxo do DARKORIA.',
      'Os props exclusivos de cada região do mundo aberto também foram refeitos: cogumelos gigantes com chapéu arredondado, urnas douradas, estandartes de guerra, samambaias, lápides, arcos em ruína e colunas com capitel e cristal.',
      'Tudo foi feito com objetos leves e instanciados, e o preset econômico reduz os enfeites em celular fraco. Lobby, palco dos ovos, HUD e jogabilidade não mudaram.',
    ],
  },
  {
    date: '25 de dezembro de 2026',
    title: 'Batalha mais leve em celular fraco',
    items: [
      'O jogo estava lento em aparelhos de entrada como o Galaxy A25. Agora o modo automático reconhece essas GPUs e entra no preset econômico sozinho: sem o brilho pesado (bloom), com resolução menor e menos efeitos — a batalha fica bem mais fluida.',
      'Se mesmo assim o aparelho sofrer, o jogo reduz a qualidade em cerca de 1 segundo, sem você precisar mexer em nada. Quem tem celular forte continua com o visual completo.',
      'Também entraram nesta atualização o botão de chat da batalha consertado (acima do joystick, respondendo ao toque) e o lobby que nunca mais abre vazio.',
    ],
  },
  {
    date: '25 de dezembro de 2026',
    title: 'Temporada 2 — O Despertar dos Céus: lançamento previsto para julho de 2027',
    items: [
      'A Temporada 2 do DARKORIA já está em andamento: nossa previsão é lançá-la completa em julho de 2027. É uma previsão, não uma data fechada — se precisar de mais tempo para ficar boa, a gente avisa aqui e no Instagram @darkoria.rpg. Os detalhes estão no Whitepaper, na seção 15.',
      'Boa parte dela já está no jogo como prévia: o continente novo O Despertar dos Céus, com 16 territórios para explorar, chefes territoriais, NPCs, recursos e segredos escondidos. No lobby, o botão Temp. 2 mostra seu progresso — o continente abre ao concluir a Primeira Temporada (as 28 fases da campanha e a derrota de Azrak), e seus heróis, dragões, equipamentos e inventário continuam com você.',
      'Também já estão preparados no conteúdo do jogo 30 monstros inéditos, 84 fases secundárias em três atos e novos personagens da história, como Vaelor, o Arauto do Eclipse, a Arquimaga Seraphina e a Capitã Nyssa.',
      'Nos próximos meses vamos terminar, testar e equilibrar a Temporada 2, cuidando do desempenho no celular, para ela chegar completa e rodando bem para todo mundo. Enquanto isso, complete a Primeira Temporada e prepare seu herói e seu dragão para o Despertar dos Céus.',
    ],
  },
  {
    date: '25 de dezembro de 2026',
    title: 'Instagram oficial e página no itch.io no ar',
    items: [
      'O DARKORIA agora tem Instagram oficial: siga @darkoria.rpg para artes, bastidores e avisos rápidos — a primeira postagem já está no ar.',
      'Também estamos no itch.io: darkoria.itch.io, mais um lugar para conhecer e jogar o DARKORIA.',
      'Os links oficiais do Instagram e do itch.io estão no rodapé deste site e na página Comunidade Oficial.',
    ],
  },
  {
    date: '25 de dezembro de 2026',
    title: 'XP não zera mais ao atravessar portal',
    items: [
      'Corrigido o bug em que o XP, o nível da partida e as evoluções escolhidas zeravam ao passar por um portal no mundo aberto.',
      'Agora seu progresso atravessa o portal com você — e também no teleporte Zaap.',
    ],
  },
  {
    date: '25 de dezembro de 2026',
    title: 'Novo ícone do jogo: o dragão negro de olhos vermelhos',
    items: [
      'O ícone do DARKORIA na tela inicial agora é o dragão negro de olhos vermelhos com o círculo de invocação, arte cheia até a borda, sem moldura branca.',
      'Para ver o ícone novo, remova o atalho antigo da tela inicial e instale o jogo de novo pelo navegador.',
    ],
  },
  {
    date: '25 de dezembro de 2026',
    title: 'Missões e evolução reorganizadas: seu herói e seu dragão sobem de verdade',
    items: [
      'O XP do herói agora vira nível automaticamente ao fim da partida, com patamares Novato, Veterano, Mestre e Lendário — e os atributos acompanham: vida, dano, crítico, armadura e movimento.',
      'Os itens de evolução dos dragões que caíam no mapa e sumiam agora ficam guardados na sua bolsa, e as chances de drop ficaram mais justas.',
      'Missões novas de caçar elites e abrir baús, com recompensas de Essência e Fragmentos Ancestrais, e um guia Como evoluir dentro da tela de Missões.',
      'A evolução do dragão ficou em ritmo justo: Adulto, Ancestral e Lendário alcançáveis jogando, sem precisar de centenas de partidas.',
    ],
  },
  {
    date: '25 de dezembro de 2026',
    title: 'Abertura cinematográfica: a história do DARKORIA no início',
    items: [
      'Quem entra pela primeira vez agora assiste a uma abertura de 40 segundos com a história do mundo: os reinos-cidades, os cinco dragões, a ameaça de Azrak e os heróis — com câmera se movendo sobre as artes oficiais, legendas e trilha.',
      'Dá para pular a qualquer momento, e quem já joga pode rever quando quiser em Configurações → Rever abertura.',
    ],
  },
  {
    date: '25 de dezembro de 2026',
    title: 'Botões organizados: Ranking e Campanha agora ficam à vista',
    items: [
      'O Ranking ganhou botão próprio no lobby, com troféu e nome visível — um toque e você cai direto no Ranking Global.',
      'A Campanha também ganhou botão próprio na lateral esquerda, sem precisar abrir gaveta nenhuma.',
      'Todos os botões laterais agora mostram o nome embaixo do ícone, legível no celular: Loja, VIP, Passe, Missões, Eventos, Campanha, Herói, Online, Ranking, Temp. 2 e Dragões.',
      'Nomes honestos: BUILDS virou HERÓIS, CÓDICE virou DIÁRIO e Grupo virou Online (salas, guildas, ranking e chat).',
    ],
  },
  {
    date: '25 de dezembro de 2026',
    title: 'Dragões mais majestosos, com movimentos e efeitos de cada raça',
    items: [
      'Os cinco dragões ganharam corpo novo: silhueta majestosa, pescoço longo, asas maiores com dedos visíveis, escamas com relevo e núcleo de energia no peito — no palco dos ovos e na batalha.',
      'Cada raça se move do seu jeito: Ignar pesado e ameaçador, Glacius majestoso e lento, Noxar sinuoso varrendo a cabeça, Sylvara suave como vento na floresta e Aetherion gracioso de asas altas.',
      'Efeitos elementais ao redor de cada dragão: brasas no Ignar, flocos de gelo no Glacius, sombra roxa no Noxar, pólen na Sylvara e luz dourada no Aetherion — com explosão de partículas no rugido e no sopro. No modo economia eles desligam para o celular respirar.',
    ],
  },
  {
    date: '25 de dezembro de 2026',
    title: 'Chefes mais fortes: lutas mais longas e recompensas maiores',
    items: [
      'Os chefes ficaram mais fortes e a luta dura mais: o alvo é uma batalha de 48 a 80 segundos, com a força do chefe escalando conforme o seu poder.',
      'O dano dos chefes subiu 20%, com limite para a luta continuar justa, e as recompensas por vencer ficaram maiores.',
      'O Chefe Mundial também foi reforçado: agora ele tem de 60 mil a 74 mil de HP — prepare-se bem antes de encarar.',
    ],
  },
  {
    date: '25 de dezembro de 2026',
    title: 'Giro 360° no lobby: veja seu herói de todos os lados',
    items: [
      'Agora o personagem gira a volta completa no lobby: arraste o dedo e veja os cinco heróis de frente, de perfil e até de costas, em 12 ângulos de arte pintada, sem parar nos lados.',
      'O giro ficou mais suave, com inércia ao soltar o dedo; se ficar parado fora da frente, o herói volta sozinho para a arte oficial.',
      'Tudo na mesma arte oficial do lobby — salão gótico, círculo de invocação vermelho e o dragão deitado e acordado atrás do herói.',
    ],
  },
  {
    date: '25 de dezembro de 2026',
    title: 'Servidor com banco ligado, segurança reforçada e lobby consertado',
    items: [
      'Banco de dados ligado ao servidor: progresso, economia e recompensas dos jogadores agora ficam salvos de verdade, mesmo quando o servidor descansa ou reinicia.',
      'Economia protegida no servidor, com regras novas de segurança publicadas para o save e o ranking — trapaça editando o progresso não passa.',
      'Administração do jogo definida e funcionando para cuidar do reino e dos jogadores.',
      'Consertado o lobby que podia abrir vazio no celular: o personagem volta a aparecer na arte oficial, com o giro por arrasto e a troca de herói funcionando.',
    ],
  },
  {
    date: '24 de dezembro de 2026',
    title: 'Jogo instalável, convide e ganhe e boas-vindas ao jogador novo',
    items: [
      'Agora dá para instalar o DARKORIA no celular: abra o jogo, toque em \u201cInstalar o jogo\u201d e ele vira aplicativo na tela inicial, com ícone próprio e tela cheia. Quando sair versão nova, o jogo avisa em vez de ficar preso na antiga.',
      'Novo \u201cConvide e ganhe\u201d: compartilhe seu link de convite e ganhe recompensa todo dia; quem entra pelo seu link começa com ouro e cristais de boas-vindas.',
      'Tela de batalha organizada: centro livre para enxergar a luta, quatro botões alinhados à direita, movimento alinhado à esquerda e textos no tamanho certo, em pé ou com o celular deitado.',
      'Jogador novo bem recebido: tutorial curto, botão \u201cComeçar a aventura\u201d direto para o Capítulo 1 e lobby mais simples até a primeira vitória.',
      'Páginas de Termos de Uso, Privacidade e Suporte publicadas aqui no site.',
    ],
  },
  {
    date: '24 de dezembro de 2026',
    title: 'Lobby novo com arte oficial e personagem que gira',
    items: [
      'Lobby refeito com arte pintada dos cinco heróis — Kael, Lunara, Morvan, Ryker e Theron — igual às referências oficiais do jogo, trocando conforme o personagem selecionado.',
      'O dragão agora repousa deitado e acordado atrás e à esquerda do herói, no salão gótico, com o círculo de invocação vermelho sob os pés do personagem.',
      'Arraste o dedo sobre o personagem para girá-lo e ver todos os lados; ao parar de mexer, ele volta sozinho para a arte oficial de frente.',
    ],
  },
  {
    date: '24 de dezembro de 2026',
    title: 'Login com Google e heróis e dragões com visual realista',
    items: [
      'Login com Google corrigido e funcionando: entre na sua conta sem cair em loop na tela de entrada, inclusive pelo celular.',
      'Personagens e dragões refeitos com aparência realista, com texturas e armaduras escuras com brilho na cor de cada herói.',
      'Lunara fiel à arte oficial: elfa de cabelo roxo, armadura escura com detalhes roxos luminosos e gema no peito.',
      'Jogo e site agora na Vercel, atualizando automaticamente a cada nova versão — é só abrir e jogar a versão mais recente.',
    ],
  },
  {
    date: '24 de dezembro de 2026',
    title: 'Modelos 3D, imagens leves e carregamento rápido',
    items: [
      'Modelos 3D (.glb) dos cinco heróis, dos cinco dragões — Ignar, Glacius, Noxar, Sylvara e Aetherion — nos estágios base, adulto e ancestral, e dos NPCs do reino.',
      'Imagens do jogo convertidas para WebP, muito mais leves sem perda visível de qualidade.',
      'Carregamento inicial cerca de 64% mais leve: o jogo abre mais rápido, principalmente no celular.',
      'Qualidade gráfica automática e adaptativa, que ajusta o visual ao desempenho do aparelho.',
    ],
  },
];

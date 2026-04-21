export interface NavLeaf {
  label: string;
  href: string;
  icon?: string;
}

export interface NavGroup {
  label: string;
  href?: string;
  icon?: string;
  items: NavEntry[];
}

export type NavEntry = NavLeaf | NavGroup;

export function isGroup(e: NavEntry): e is NavGroup {
  return 'items' in e;
}

const base = '/pt/guias';
const g = (path: string) => `${base}/${path}/`;

export const navPt: NavGroup[] = [
  {
    label: 'Introdução',
    icon: 'achievement_reputation_08',
    items: [
      { label: 'Primeiros Passos', href: g('primeiros-passos'), icon: 'achievement_reputation_08' },
    ],
  },
  {
    label: 'Raças',
    href: g('racas'),
    icon: 'achievement_character_human_female',
    items: [
      { label: 'Visão Geral', href: g('racas') },
      {
        label: 'Aliança',
        items: [
          { label: 'Humano', href: g('racas/humano'), icon: 'race_human_male' },
          { label: 'Anão', href: g('racas/anao'), icon: 'race_dwarf_male' },
          { label: 'Elfo Noturno', href: g('racas/elfo-noturno'), icon: 'race_nightelf_male' },
          { label: 'Gnomo', href: g('racas/gnomo'), icon: 'race_gnome_male' },
          { label: 'Draenei', href: g('racas/draenei'), icon: 'race_draenei_male' },
          { label: 'Worgen', href: g('racas/worgen'), icon: 'race_worgen_male' },
        ],
      },
      {
        label: 'Horda',
        items: [
          { label: 'Morto-Vivo', href: g('racas/morto-vivo'), icon: 'race_undead_male' },
          { label: 'Orc', href: g('racas/orc'), icon: 'race_orc_male' },
          { label: 'Troll', href: g('racas/troll'), icon: 'race_troll_male' },
          { label: 'Tauren', href: g('racas/tauren'), icon: 'race_tauren_male' },
          { label: 'Elfo do Sangue', href: g('racas/elfo-sangrento'), icon: 'race_bloodelf_male' },
          { label: 'Goblin', href: g('racas/goblin'), icon: 'race_goblin_male' },
        ],
      },
      {
        label: 'Neutras',
        items: [
          { label: 'Pandaren', href: g('racas/pandaren'), icon: 'race_pandaren_male_alliance' },
          { label: 'Dracthyr', href: g('racas/dracthyr'), icon: 'race_dracthyr_visage_female' },
        ],
      },
    ],
  },
  {
    label: 'Raças Aliadas',
    href: g('racas-aliadas'),
    icon: 'achievement_alliedrace_voidelf',
    items: [
      { label: 'Visão Geral', href: g('racas-aliadas') },
      {
        label: 'Aliança',
        items: [
          { label: 'Elfo do Vazio', href: g('racas-aliadas/elfo-vazio'), icon: 'race_voidelf_male' },
          { label: 'Draenei Iluminado', href: g('racas-aliadas/draenei-iluminado'), icon: 'race_lightforgeddraenei_male' },
          { label: 'Anão de Ferro Negro', href: g('racas-aliadas/anao-ferro-negro'), icon: 'race_darkirondwarf_male' },
          { label: 'Humano Kul Tirano', href: g('racas-aliadas/kul-tirano'), icon: 'race_kultiran_male' },
          { label: 'Mecagnomo', href: g('racas-aliadas/mecagnomo'), icon: 'race_mechagnome_male' },
        ],
      },
      {
        label: 'Horda',
        items: [
          { label: 'Alto Noturno', href: g('racas-aliadas/alto-noturno'), icon: 'race_nightborne_male' },
          { label: 'Tauren das Montanhas', href: g('racas-aliadas/tauren-montanhas'), icon: 'race_highmountaintauren_male' },
          { label: 'Orc Mag\'har', href: g('racas-aliadas/orc-maghar'), icon: 'race_magharorc_male' },
          { label: 'Troll Zandalari', href: g('racas-aliadas/troll-zandalari'), icon: 'race_zandalari_male' },
          { label: 'Vulpera', href: g('racas-aliadas/vulpera'), icon: 'race_vulpera_male' },
        ],
      },
      {
        label: 'Ambas',
        items: [
          { label: 'Terroso', href: g('racas-aliadas/terroso'), icon: 'race_earthen_male' },
          { label: 'Haranir', href: g('racas-aliadas/haranir'), icon: 'inv_misc_questionmark' },
        ],
      },
    ],
  },
  {
    label: 'Classes',
    href: g('classes'),
    icon: 'classicon_warrior',
    items: [
      { label: 'Visão Geral', href: g('classes') },
      { label: 'Guerreiro', href: g('classes/guerreiro'), icon: 'classicon_warrior' },
      { label: 'Paladino', href: g('classes/paladino'), icon: 'classicon_paladin' },
      { label: 'Caçador', href: g('classes/cacador'), icon: 'classicon_hunter' },
      { label: 'Ladino', href: g('classes/ladino'), icon: 'classicon_rogue' },
      { label: 'Sacerdote', href: g('classes/sacerdote'), icon: 'classicon_priest' },
      { label: 'Cavaleiro da Morte', href: g('classes/cavaleiro-da-morte'), icon: 'classicon_deathknight' },
      { label: 'Xamã', href: g('classes/xama'), icon: 'classicon_shaman' },
      { label: 'Mago', href: g('classes/mago'), icon: 'classicon_mage' },
      { label: 'Bruxo', href: g('classes/bruxo'), icon: 'classicon_warlock' },
      { label: 'Monge', href: g('classes/monge'), icon: 'classicon_monk' },
      { label: 'Druida', href: g('classes/druida'), icon: 'classicon_druid' },
      { label: 'Caçador de Demônios', href: g('classes/cacador-de-demonios'), icon: 'classicon_demonhunter' },
      { label: 'Evocador', href: g('classes/evocador'), icon: 'classicon_evoker' },
    ],
  },
  {
    label: 'Profissões',
    href: g('profissoes'),
    icon: 'trade_engineering',
    items: [
      { label: 'Visão Geral', href: g('profissoes') },
      {
        label: 'Profissões de Criação',
        href: g('profissoes/criacao'),
        items: [
          { label: 'Ferraria', href: g('profissoes/criacao/ferraria'), icon: 'trade_blacksmithing' },
          { label: 'Alfaiataria', href: g('profissoes/criacao/alfaiataria'), icon: 'trade_tailoring' },
          { label: 'Couraria', href: g('profissoes/criacao/couraria'), icon: 'inv_misc_leatherscrap_04' },
          { label: 'Joalheria', href: g('profissoes/criacao/joalheria'), icon: 'inv_misc_gem_01' },
          { label: 'Engenharia', href: g('profissoes/criacao/engenharia'), icon: 'trade_engineering' },
          { label: 'Alquimia', href: g('profissoes/criacao/alquimia'), icon: 'trade_alchemy' },
          { label: 'Inscrição', href: g('profissoes/criacao/inscricao'), icon: 'inv_inscription_tradeskill01' },
          { label: 'Encantamento', href: g('profissoes/criacao/encantamento'), icon: 'trade_engraving' },
        ],
      },
      {
        label: 'Profissões de Coleta',
        href: g('profissoes/coleta'),
        items: [
          { label: 'Mineração', href: g('profissoes/coleta/mineracao'), icon: 'trade_mining' },
          { label: 'Herbalismo', href: g('profissoes/coleta/herbalismo'), icon: 'trade_herbalism' },
          { label: 'Esfolamento', href: g('profissoes/coleta/esfolamento'), icon: 'inv_misc_pelt_bear_ruin_02' },
        ],
      },
      {
        label: 'Profissões Adicionais',
        href: g('profissoes/adicionais'),
        items: [
          { label: 'Culinária', href: g('profissoes/adicionais/culinaria'), icon: 'inv_misc_food_15' },
          { label: 'Pescaria', href: g('profissoes/adicionais/pescaria'), icon: 'trade_fishing' },
          { label: 'Arqueologia', href: g('profissoes/adicionais/arqueologia'), icon: 'trade_archaeology' },
        ],
      },
    ],
  },
  {
    label: 'Midnight: Season 1',
    icon: 'achievement_challengemode_gold',
    items: [
      {
        label: 'Dungeons',
        href: g('midnight-s1/dungeons'),
        items: [
          { label: 'Sistema de Míticas+', href: g('midnight-s1/dungeons'), icon: 'achievement_challengemode_gold' },
          { label: 'Afixos da Season 1', href: g('midnight-s1/dungeons/afixos'), icon: 'inv_misc_rune_09' },
          { label: 'Catacumbas de Quel\'Thalas', href: g('midnight-s1/dungeons/catacumbas-quelthalas') },
          { label: 'Forja das Sombras Arcanas', href: g('midnight-s1/dungeons/forja-sombras-arcanas') },
          { label: 'Ruínas de Silvermoon', href: g('midnight-s1/dungeons/ruinas-silvermoon') },
          { label: 'O Véu Escarlate', href: g('midnight-s1/dungeons/veu-escarlate') },
          { label: 'Espiral do Vazio', href: g('midnight-s1/dungeons/espiral-vazio') },
          { label: 'Câmaras da Maré Sombria', href: g('midnight-s1/dungeons/camaras-mare-sombria') },
        ],
      },
      {
        label: 'Raids',
        href: g('midnight-s1/raids'),
        items: [
          { label: 'Sobre Raids', href: g('midnight-s1/raids') },
          {
            label: 'O Coração das Trevas',
            href: g('midnight-s1/raids/coracao-das-trevas'),
            items: [
              { label: 'Arauto da Sombra', href: g('midnight-s1/raids/coracao-das-trevas/arauto-da-sombra') },
              { label: 'Guardião Corrompido', href: g('midnight-s1/raids/coracao-das-trevas/guardiao-corrompido') },
              { label: 'Conselho das Trevas', href: g('midnight-s1/raids/coracao-das-trevas/conselho-das-trevas') },
              { label: 'Voz do Vazio', href: g('midnight-s1/raids/coracao-das-trevas/voz-do-vazio') },
              { label: 'A Sombra Eterna', href: g('midnight-s1/raids/coracao-das-trevas/sombra-eterna') },
            ],
          },
        ],
      },
      {
        label: 'Imersões',
        href: g('midnight-s1/imersoes'),
        items: [
          { label: 'Sobre Imersões', href: g('midnight-s1/imersoes') },
          { label: 'Cripta Esquecida', href: g('midnight-s1/imersoes/cripta-esquecida') },
          { label: 'Torre da Vigília', href: g('midnight-s1/imersoes/torre-da-vigilia') },
          { label: 'Jardins do Crepúsculo', href: g('midnight-s1/imersoes/jardins-do-crepusculo') },
          { label: 'Câmaras Sombrias', href: g('midnight-s1/imersoes/camaras-sombrias') },
        ],
      },
    ],
  },
  {
    label: 'Grande Cofre',
    icon: 'inv_chest_chain_14',
    items: [
      { label: 'Como Funciona', href: g('grande-cofre'), icon: 'inv_chest_chain_14' },
    ],
  },
  {
    label: 'Moedas de Midnight',
    href: g('moedas'),
    icon: 'inv_10_gearcraft_cliffforgedcoinpurse_color1',
    items: [
      { label: 'Visão Geral', href: g('moedas') },
      { label: 'Artisan Moxie', href: g('moedas/artisan-moxie') },
      { label: 'Brimming Arcana', href: g('moedas/brimming-arcana') },
      { label: 'Luminous Dust', href: g('moedas/luminous-dust') },
      { label: 'Remnant of Anguish', href: g('moedas/remnant-of-anguish') },
      { label: 'Shard of Dundun', href: g('moedas/shard-of-dundun') },
      { label: 'Unalloyed Abundance', href: g('moedas/unalloyed-abundance') },
      { label: 'Voidlight Marl', href: g('moedas/voidlight-marl') },
      { label: 'Dawncrests', href: g('moedas/dawncrests') },
      { label: 'Spark of Radiance', href: g('moedas/spark-of-radiance') },
    ],
  },
  {
    label: 'Renome',
    href: g('renome'),
    icon: 'achievement_reputation_01',
    items: [
      { label: 'Sobre Renome', href: g('renome') },
      { label: 'Guardas do Amanhecer', href: g('renome/guardas-do-amanhecer') },
      { label: 'Enclave Arcano', href: g('renome/enclave-arcano') },
      { label: 'Sentinelas da Sombra', href: g('renome/sentinelas-da-sombra') },
      { label: 'Irmandade de Quel\'Thalas', href: g('renome/irmandade-quelthalas') },
      { label: 'Círculo do Alvorecer', href: g('renome/circulo-do-alvorecer') },
    ],
  },
  {
    label: 'Economia',
    icon: 'inv_misc_coin_02',
    items: [
      { label: 'Casa de Leilão', href: g('casa-de-leilao'), icon: 'inv_misc_coin_02' },
      { label: 'Vínculo de Itens', href: g('vinculo-de-itens'), icon: 'inv_misc_key_13' },
    ],
  },
  {
    label: 'Eventos',
    icon: 'inv_misc_map_01',
    items: [
      { label: 'Eventos Semanais', href: g('eventos/semanais'), icon: 'inv_misc_map_01' },
      { label: 'Eventos Sazonais', href: g('eventos/sazonais'), icon: 'inv_valentineschocolate01' },
    ],
  },
];

/** Original species palettes for the Atlas tutor cast (SVG character system). */
export interface SpeciesPalette {
  fur: string;
  dark: string;
  light: string;
  belly: string;
  beak?: string;
  ink: string;
  white: string;
}

const INK = '#232849';
const WHITE = '#FFFFFF';

export const SPECIES_PALETTES: Record<string, SpeciesPalette> = {
  otter: { fur: '#9A643C', dark: '#754826', light: '#F3D9BC', belly: '#F8E7D2', ink: INK, white: WHITE },
  fox: { fur: '#EE7A2E', dark: '#C0511A', light: '#FFF1E0', belly: '#FFF7EC', ink: INK, white: WHITE },
  chameleon: { fur: '#5CBB74', dark: '#2F8E4F', light: '#DDF5E1', belly: '#F1FBEF', ink: INK, white: WHITE },
  octopus: { fur: '#43A5E6', dark: '#2079B8', light: '#D8F0FF', belly: '#EAF7FF', ink: INK, white: WHITE },
  owl: { fur: '#8E70E6', dark: '#5F42BE', light: '#F1EAFF', belly: '#F6F0FF', beak: '#F6B93B', ink: INK, white: WHITE },
  dog: { fur: '#E7AC58', dark: '#BE802F', light: '#FFF3DE', belly: '#FFF8EC', ink: INK, white: WHITE },
  redpanda: { fur: '#DD6A3A', dark: '#A4431F', light: '#FFEFE3', belly: '#FFF5EB', ink: INK, white: WHITE },
  tortoise: { fur: '#8CB154', dark: '#5F8330', light: '#EFF6DA', belly: '#F6FAE9', ink: INK, white: WHITE },
  magpie: { fur: '#3E4470', dark: '#262A4C', light: '#EFEEFB', belly: '#F8F7FF', beak: '#A9AEC6', ink: INK, white: WHITE },
  cat: { fur: '#44BFB4', dark: '#218F86', light: '#E3F8F5', belly: '#F1FCFA', ink: INK, white: WHITE },
  raccoon: { fur: '#8493C4', dark: '#3D4B7C', light: '#EEF2FF', belly: '#F6F8FF', ink: INK, white: WHITE },
  parrot: { fur: '#E4554B', dark: '#B83028', light: '#FFE4DF', belly: '#FFF1EE', beak: '#F6B93B', ink: INK, white: WHITE },
  deer: { fur: '#62A881', dark: '#387A5E', light: '#E8F7EE', belly: '#F3FBF5', ink: INK, white: WHITE },
  squirrel: { fur: '#DE9042', dark: '#A05E22', light: '#FFEBD4', belly: '#FFF4E6', ink: INK, white: WHITE },
  beaver: { fur: '#A27445', dark: '#744D26', light: '#F5E5D2', belly: '#FBF0E3', ink: INK, white: WHITE },
  elephant: { fur: '#8D9EC8', dark: '#5E6E9F', light: '#EEF1FB', belly: '#F6F8FD', ink: INK, white: WHITE },
  meerkat: { fur: '#CEA066', dark: '#8F6636', light: '#FCF1DE', belly: '#FFF8EC', ink: INK, white: WHITE },
  cheetah: { fur: '#ECBA46', dark: '#B1831F', light: '#FFF5D8', belly: '#FFF9E9', ink: INK, white: WHITE },
  badger: { fur: '#7285B0', dark: '#2F3550', light: '#F6F8FF', belly: '#FBFBFF', ink: INK, white: WHITE },
  peacock: { fur: '#3489DC', dark: '#1C5BA6', light: '#DEEFFF', belly: '#EFF7FF', beak: '#F6B93B', ink: INK, white: WHITE },
  penguin: { fur: '#3C4F80', dark: '#212C4C', light: '#FFFFFF', belly: '#FFFFFF', beak: '#F6B93B', ink: INK, white: WHITE },
  hedgehog: { fur: '#B47E4D', dark: '#7D522B', light: '#FAECD9', belly: '#FDF4E7', ink: INK, white: WHITE },
};

export type SpeciesKey = keyof typeof SPECIES_PALETTES;

const SPECIES_MATCHERS: [RegExp, SpeciesKey][] = [
  [/otter/i, 'otter'],
  [/hedgehog/i, 'hedgehog'],
  [/red panda/i, 'redpanda'],
  [/red fox|fox/i, 'fox'],
  [/chameleon/i, 'chameleon'],
  [/octopus/i, 'octopus'],
  [/owl/i, 'owl'],
  [/retriever|dog/i, 'dog'],
  [/tortoise|turtle/i, 'tortoise'],
  [/magpie/i, 'magpie'],
  [/raccoon/i, 'raccoon'],
  [/parrot/i, 'parrot'],
  [/deer/i, 'deer'],
  [/squirrel/i, 'squirrel'],
  [/beaver/i, 'beaver'],
  [/elephant/i, 'elephant'],
  [/meerkat/i, 'meerkat'],
  [/cheetah/i, 'cheetah'],
  [/badger/i, 'badger'],
  [/peacock/i, 'peacock'],
  [/penguin/i, 'penguin'],
  [/cat/i, 'cat'],
];

export function speciesKeyOf(species: string): SpeciesKey {
  for (const [re, key] of SPECIES_MATCHERS) if (re.test(species)) return key;
  return 'otter';
}

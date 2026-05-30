const LEVEL_TRANSLATIONS = {
  'Baby I': 'Bebê I',
  'Baby II': 'Bebê II',
  Child: 'Criança',
  Adult: 'Adulto',
  Perfect: 'Perfeito',
  Ultimate: 'Supremo',
  Armor: 'Armadura',
  Hybrid: 'Híbrido',
  'Super Ultimate': 'Super Supremo',
  Unknown: 'Desconhecido',
};

const ATTRIBUTE_TRANSLATIONS = {
  Data: 'Dados',
  Vaccine: 'Vacina',
  Virus: 'Vírus',
  Free: 'Livre',
  Variable: 'Variável',
  Unknown: 'Desconhecido',
};

const TYPE_TRANSLATIONS = {
  Beast: 'Fera',
  Bird: 'Ave',
  Cyborg: 'Ciborgue',
  Demon: 'Demônio',
  Dragon: 'Dragão',
  Fairy: 'Fada',
  Holy: 'Sagrado',
  Insect: 'Inseto',
  Machine: 'Máquina',
  Mammal: 'Mamífero',
  Mineral: 'Mineral',
  Mutant: 'Mutante',
  Plant: 'Planta',
  Reptile: 'Réptil',
  'Sea Animal': 'Animal Marinho',
  Slime: 'Gosma',
  Warrior: 'Guerreiro',
  Wizard: 'Mago',
};

const UI_TRANSLATIONS = {
  Skills: 'Habilidades',
  skill: 'habilidade',
};

function translateWithDictionary(value, dictionary) {
  if (!value) {
    return value;
  }

  return dictionary[value] || value;
}

export function translateLevel(value) {
  return translateWithDictionary(value, LEVEL_TRANSLATIONS);
}

export function translateAttribute(value) {
  return translateWithDictionary(value, ATTRIBUTE_TRANSLATIONS);
}

export function translateType(value) {
  return translateWithDictionary(value, TYPE_TRANSLATIONS);
}

export function translateUi(value) {
  return translateWithDictionary(value, UI_TRANSLATIONS);
}

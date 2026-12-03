import { Container } from '../types/container';

export const containers: Container[] = [
  // Conteneur 6 pieds - Occasion
  {
    id: 'cont-6p-occasion',
    type: 'conteneur',
    size: '6 pieds',
    state: 'occasion',
    title: 'Conteneur Occasion 6 pieds',
    pageTitle: 'Conteneur Occasion 6 pieds',
    description: "Conteneur de stockage d'occasion de 6 pieds, idéal pour le stockage compact et sécurisé. Robuste et pratique, il convient parfaitement pour entreposer du matériel, des outils ou des archives, etc. dans un petit espace.",
    littleDescription: "Petit conteneur d'occasion de 6 pieds, robuste et idéal pour du stockage sécurisé.",
    image: '/models/images/6peids.png',
    dimensions: {
      length: 1.98,
      width: 1.95,
      height: 1.91,
      storageCapacity: 3.3,
      volume: 6.66
    },
    purchasePrice: 1250,
    rentalPrice: null,
    characteristic: {
      first: "Étanche aux intempéries",
      second: "Sol en bois contreplaqué",
      third: "Structure robuste en acier",
      fourth: "Doubles portes battantes",
      fifth: "Livraison possible en supplément, sur devis",
    },
    deliveryOptions: {
      purchaseHomeDelivery: true,
      rentalHomeDelivery: false,
      rentalOnSite: false,
    },
  },

  // Conteneur 6 pieds - Neuf
  {
    id: 'cont-6p-neuf',
    type: 'conteneur',
    size: '6 pieds',
    state: 'neuf',
    title: 'Conteneur Neuf 6 pieds',
    pageTitle: 'Conteneur Neuf 6 pieds',
    description: 'Conteneur de stockage neuf de 6 pieds offrant une solution de stockage compacte et durable. Construit en acier, il garantit une protection optimale du matériel, etc.',
    littleDescription: 'Conteneur neuf de 6 pieds, parfait pour sécuriser du matériel, etc.',
    image: '/models/images/6peids.png',
    dimensions: {
      length: 1.98,
      width: 1.95,
      height: 1.91,
      storageCapacity: 3.3,
      volume: 6.66
    },
    purchasePrice: 1925,
    rentalPrice: null,
    characteristic: {
      first: "Étanche aux intempéries",
      second: "Sol en bois contreplaqué",
      third: "Structure robuste en acier",
      fourth: "Doubles portes battantes",
      fifth: "Sécurisé avec une fermeture renforcée, retardateur d'effraction",
      sixth: "Livraison possible en supplément, sur devis",
    },
    deliveryOptions: {
      purchaseHomeDelivery: true,
      rentalHomeDelivery: false,
      rentalOnSite: false,
    },
  },

  // Conteneur 8 pieds - Occasion
  {
    id: 'cont-8p-occasion',
    type: 'conteneur',
    size: '8 pieds',
    state: 'occasion',
    title: 'Conteneur Occasion ou Dernier Voyage 8 pieds',
    pageTitle: "Conteneur de stockage d'occasion ou maritime Dernier Voyage 8 pieds",
    description: "Conteneur de stockage d'occasion ou maritime dernier voyage de 8 pieds offrant une capacité de stockage supérieure tout en restant facile à installer dans des espaces restreints. Parfait pour sécuriser outils, marchandises ou équipements, etc.",
    littleDescription: "Conteneur d'occasion de 8 pieds, pratique pour un stockage supplémentaire.",
    image: '/models/images/8pieds.png',
    dimensions: {
      length: 2.43,
      width: 2.2,
      height: 2.26,
      storageCapacity: 4.7,
      volume: 9.82
    },
    purchasePrice: 1800,
    rentalPrice: 80,
    characteristic: {
      first: "Étanche aux intempéries",
      second: "Sol en bois contreplaqué",
      third: "Structure robuste en acier, en acier corten pour les conteneurs maritimes",
      fourth: "Doubles portes battantes",
      fifth: "Peut être de stockage ou pour usage maritime",
      sixth: "Livraison possible en supplément, sur devis",
    },
    deliveryOptions: {
      purchaseHomeDelivery: true,
      rentalHomeDelivery: true,
      rentalOnSite: true,
    },
  },

  // Conteneur 8 pieds - Neuf
  {
    id: 'cont-8p-neuf',
    type: 'conteneur',
    size: '8 pieds',
    state: 'neuf',
    title: 'Conteneur Neuf ou Premier Voyage 8 pieds',
    pageTitle: 'Conteneur de stockage Neuf ou maritime Premier Voyage 8 pieds',
    description: 'Conteneur de stockage neuf ou maritime premier voyage de 8 pieds, conçu pour offrir un espace de stockage sécurisé et durable. Sa structure en acier assure une excellente résistance au temps et aux manipulations.',
    littleDescription: 'Conteneur neuf de 8 pieds : Solution idéale pour protéger vos biens.',
    image: '/models/images/8pieds.png',
    dimensions: {
      length: 2.43,
      width: 2.2,
      height: 2.26,
      storageCapacity: 4.7,
      volume: 9.82
    },
    purchasePrice: 2725,
    rentalPrice: 80,
    characteristic: {
      first: "Étanche aux intempéries",
      second: "Sol en bois contreplaqué",
      third: "Structure robuste en acier, en acier corten pour les conteneurs maritimes",
      fourth: "Doubles portes battantes",
      fifth: "Sécurisé avec une fermeture renforcée, retardateur d'effraction",
      sixth: "Peut être de stockage ou pour usage maritime",
      seventh: "Livraison possible en supplément, sur devis",
    },
    deliveryOptions: {
      purchaseHomeDelivery: true,
      rentalHomeDelivery: true,
      rentalOnSite: true,
    },
  },

  // Conteneur 10 pieds - Occasion
  {
    id: 'cont-10p-occasion',
    type: 'conteneur',
    size: '10 pieds',
    state: 'occasion',
    title: 'Conteneur Occasion ou Dernier Voyage 10 pieds',
    pageTitle: "Conteneur de stockage d'occasion ou maritime Dernier Voyage 10 pieds",
    description: "Conteneur de stockage d'occasion ou maritime Dernier Voyage de 10 pieds offrant un espace de stockage polyvalent et sécurisé. Sa taille intermédiaire en fait un excellent choix pour les chantiers et zones industrielles.",
    littleDescription: "Conteneur 10 pieds d'occasion, bonne capacité et prix attractif.",
    image: '/models/images/10pieds.png',
    dimensions: {
      length: 2.99,
      width: 2.43,
      height: 2.59,
      storageCapacity: 7.26,
      volume: 15.89
    },
    purchasePrice: 1750,
    rentalPrice: 80,
    characteristic: {
      first: "Étanches aux intempéries",
      second: "Structure robuste en acier, en acier corten pour les conteneurs maritimes",
      third: "Peut être de stockage ou pour usage maritime",
      fourth: "Sol en bois contreplaqué",
      fifth: "Doubles portes battantes",
      sixth: "Livraison possible en supplément, sur devis",
    },
    deliveryOptions: {
      purchaseHomeDelivery: true,
      rentalHomeDelivery: true,
      rentalOnSite: true,
    },
  },

  // Conteneur 10 pieds - Neuf
  {
    id: 'cont-10p-neuf',
    type: 'conteneur',
    size: '10 pieds',
    state: 'neuf',
    title: 'Conteneur Neuf ou Premier Voyage 10 pieds',
    pageTitle: 'Conteneur de stockage Neuf ou maritime Premier Voyage 10 pieds',
    description: 'Conteneur de stockage Neuf ou maritime Premier Voyage de 10 pieds combinant compacité et grande résistance. Parfait pour le stockage professionnel ou personnel.',
    littleDescription: 'Conteneur 10 pieds neuf, robuste et adapté au stockage professionnel.',
    image: '/models/images/10pieds.png',
    dimensions: {
      length: 2.99,
      width: 2.43,
      height: 2.59,
      storageCapacity: 7.26,
      volume: 15.89
    },
    purchasePrice: 2890,
    rentalPrice: 80,
    characteristic: {
      first: "Étanches aux intempéries",
      second: "Structure robuste en acier, en acier corten pour les conteneurs maritimes",
      third: "Peut être de stockage ou pour usage maritime",
      fourth: "Sol en bois contreplaqué",
      fifth: "Doubles portes battantes",
      sixth: "Sécurisé avec une fermeture renforcée, retardateur d'effraction",
      seventh: "Livraison possible en supplément, sur devis",
    },
    deliveryOptions: {
      purchaseHomeDelivery: true,
      rentalHomeDelivery: true,
      rentalOnSite: true,
    },
  },

  // Conteneur 15 pieds - Occasion
  {
    id: 'cont-15p-occasion',
    type: 'conteneur',
    size: '15 pieds',
    state: 'occasion',
    description: "Conteneur maritime 15 pieds d'occasion offrant un volume supplémentaire pour le stockage intermédiaire. Une solution fiable pour entreposer du matériel sur le long terme.",
    littleDescription: "Conteneur 15 pieds d'occasion, parfait pour stocker plus facilement.",
    image: '/models/images/15pieds.png',
    dimensions: {
      length: 4.5,
      width: 2.43,
      height: 2.59,
      storageCapacity: 10.93
    },
    purchasePrice: 1800,
    rentalPrice: null,
    characteristic: {
      first: "Étanche au intempérie",
      second: "Structure robuste en acier",
      third: "Sol en bois contreplaqué",
      fourth: "Sécurisé avec fermeture renforcée",
      fifth: "Certfifié pour usage maritime",
      sixth: "Porte double battante",
    },
    deliveryOptions: {
      purchaseHomeDelivery: true,
      rentalHomeDelivery: true,
      rentalOnSite: false,
    },
  },

  // Conteneur 20 pieds - Occasion
  {
    id: 'cont-20p-occasion',
    type: 'conteneur',
    size: '20 pieds',
    state: 'occasion',
    description: "Conteneur maritime 20 pieds d'occasion, format standard le plus utilisé dans le transport et le stockage. Spacieux, robuste et polyvalent, il s'adapte à toutes les utilisations.",
    littleDescription: 'Conteneur 20 pieds occasion, grand volume à prix réduit.',
    image: '/models/images/20pieds.png',
    dimensions: {
      length: 6.05,
      width: 2.43,
      height: 2.59,
      storageCapacity: 14.7
    },
    purchasePrice: 1850,
    rentalPrice: 120,
    characteristic: {
      first: "Étanche au intempérie",
      second: "Structure robuste en acier",
      third: "Sol en bois contreplaqué",
      fourth: "Sécurisé avec fermeture renforcée",
      fifth: "Certfifié pour usage maritime",
      sixth: "Porte double battante",
    },
    deliveryOptions: {
      purchaseHomeDelivery: true,
      rentalHomeDelivery: true,
      rentalOnSite: true,
    },
  },

  // Conteneur 20 pieds - Premier voyage
  {
    id: 'cont-20p-premier-voyage',
    type: 'conteneur',
    size: '20 pieds',
    state: 'premier-voyage',
    description: 'Conteneur maritime 20 pieds premier voyage neuf. Fiable et étanche, il constitue une solution idéale pour le stockage longue durée ou la transformation.',
    littleDescription: 'Conteneur 20 pieds premier voyage, neuf.',
    image: '/models/images/20pieds.png',
    dimensions: {
      length: 6.05,
      width: 2.43,
      height: 2.59,
      storageCapacity: 14.7
    },
    purchasePrice: 2600,
    rentalPrice: 120,
    characteristic: {
      first: "Étanche au intempérie",
      second: "Structure robuste en acier",
      third: "Sol en bois contreplaqué",
      fourth: "Sécurisé avec fermeture renforcée",
      fifth: "Certfifié pour usage maritime",
      sixth: "Porte double battante",
    },
    deliveryOptions: {
      purchaseHomeDelivery: true,
      rentalHomeDelivery: true,
      rentalOnSite: true,
    },
  },

  // Conteneur 40 pieds - Occasion
  {
    id: 'cont-40p-occasion',
    type: 'conteneur',
    size: '40 pieds',
    state: 'occasion',
    description: "Conteneur maritime 40 pieds d'occasion offrant un immense volume de stockage. Idéal pour entreposer du matériel encombrant ou créer des structures modulaires à grand format.",
    littleDescription: "Grand conteneur 40 pieds d'occasion, capacité maximale.",
    image: '/models/images/40pieds.png',
    dimensions: {
      length: 12.19,
      width: 2.43,
      height: 2.59,
      storageCapacity: 29.6
    },
    purchasePrice: 2150,
    rentalPrice: null,
    characteristic: {
      first: "Étanche au intempérie",
      second: "Structure robuste en acier",
      third: "Sol en bois contreplaqué",
      fourth: "Sécurisé avec fermeture renforcée",
      fifth: "Certfifié pour usage maritime",
      sixth: "Porte double battante",
    },
    deliveryOptions: {
      purchaseHomeDelivery: false,
      rentalHomeDelivery: false,
      rentalOnSite: false,
    },
  },

  // Conteneur 40 pieds - Premier voyage
  {
    id: 'cont-40p-premier-voyage',
    type: 'conteneur',
    size: '40 pieds',
    state: 'premier-voyage',
    description: 'Conteneur maritime 40 pieds premier voyage, offrant un état neuf et une grande durabilité. Parfait pour les projets nécessitant un grand volume ou une transformation en module.',
    littleDescription: 'Conteneur 40 pieds premier voyage, état neuf.',
    image: '/models/images/40pieds.png',
    dimensions: {
      length: 12.19,
      width: 2.43,
      height: 2.59,
      storageCapacity: 29.6
    },
    purchasePrice: 4600,
    rentalPrice: null,
    characteristic: {
      first: "Étanche au intempérie",
      second: "Structure robuste en acier",
      third: "Sol en bois contreplaqué",
      fourth: "Sécurisé avec fermeture renforcée",
      fifth: "Certfifié pour usage maritime",
      sixth: "Porte double battante",
    },
    deliveryOptions: {
      purchaseHomeDelivery: false,
      rentalHomeDelivery: false,
      rentalOnSite: false,
    },
  },

  {
    id: 'bungalow-occasion-6x250',
    type: 'bungalow',
    size: '6m x 2.50m',
    state: 'occasion',
    description: "Bungalow modulaire d'occasion, idéal pour aménager rapidement un espace de bureau, de réunion, etc. Fonctionnel et polyvalent, il s'adapte à tous les projets.",
    littleDescription: "Bungalow d'occasion pratique pour créer un espace de travail.",
    image: '/models/images/Bungalow.png',
    dimensions: {
      length: 6,
      width: 2.5,
      height: 2.5,
      storageCapacity: 15
    },
    purchasePrice: 3500,
    rentalPrice: null,
    characteristic: {
      first: "Étanche aux intempéries",
      second: "Sol en bois contreplaqué",
      third: "Modulable",
      fourth: "Livraison possible en supplément, sur devis",
    },
    deliveryOptions: {
      purchaseHomeDelivery: true,
      rentalHomeDelivery: false,
      rentalOnSite: false,
    },
  },
  {
    id: 'bungalow-occasion-6x300',
    type: 'bungalow',
    size: '6m x 3m',
    state: 'occasion',
    description: "Bungalow modulaire d'occasion, idéal pour aménager rapidement un espace de bureau, de réunion, etc. Fonctionnel et polyvalent, il s'adapte à tous les projets.",
    littleDescription: "Bungalow d'occasion pratique pour créer un espace de travail.",
    image: '/models/images/Bungalow.png',
    dimensions: {
      length: 6,
      width: 3,
      height: 2.5,
      storageCapacity: 18
    },
    purchasePrice: 4500,
    rentalPrice: null,
    characteristic: {
      first: "Étanche aux intempéries",
      second: "Sol en bois contreplaqué",
      third: "Modulable",
      fourth: "Livraison possible en supplément, sur devis",
    },
    deliveryOptions: {
      purchaseHomeDelivery: true,
      rentalHomeDelivery: false,
      rentalOnSite: false,
    },
  },
  {
    id: 'bungalow-neuf-6x250',
    type: 'bungalow',
    size: '6m x 2.50m',
    state: 'neuf',
    description: "Bungalow modulaire neuf offrant une solution moderne et confortable pour créer des bureaux, des vestiaires, des espaces techniques, etc. Parfait pour les chantiers et installations professionnelles.",
    littleDescription: "Bungalow neuf, moderne et entièrement aménageable.",
    image: '/models/images/Bungalow.png',
    dimensions: {
      length: 6,
      width: 2.5,
      height: 2.5,
      storageCapacity: 15
    },
    purchasePrice: 5990,
    rentalPrice: null,
    characteristic: {
      first: "Étanche aux intempéries",
      second: "Sol en bois contreplaqué",
      third: "Modulable",
      fourth: "Livraison possible en supplément, sur devis",
    },
    deliveryOptions: {
      purchaseHomeDelivery: true,
      rentalHomeDelivery: false,
      rentalOnSite: false,
    },
  },
  {
    id: 'bungalow-neuf-6x300',
    type: 'bungalow',
    size: '6m x 3m',
    state: 'neuf',
    description: "Bungalow modulaire neuf offrant une solution moderne et confortable pour créer des bureaux, des vestiaires, des espaces techniques, etc. Parfait pour les chantiers et installations professionnelles.",
    littleDescription: "Bungalow neuf, moderne et entièrement aménageable.",
    image: '/models/images/Bungalow.png',
    dimensions: {
      length: 6,
      width: 3,
      height: 2.5,
      storageCapacity: 18
    },
    purchasePrice: 9000,
    rentalPrice: null,
    characteristic: {
      first: "Étanche aux intempéries",
      second: "Sol en bois contreplaqué",
      third: "Modulable",
      fourth: "Livraison possible en supplément, sur devis",
    },
    deliveryOptions: {
      purchaseHomeDelivery: true,
      rentalHomeDelivery: false,
      rentalOnSite: false,
    },
  }
];

// Fonctions utilitaires pour accéder aux données
export const getContainerById = (id: string): Container | undefined => {
  return containers.find(container => container.id === id);
};

export const getContainersByType = (type: 'conteneur' | 'bungalow'): Container[] => {
  return containers.filter(container => container.type === type);
};

export const getContainersByState = (state: 'neuf' | 'occasion' | 'premier-voyage'): Container[] => {
  return containers.filter(container => container.state === state);
};

export const getContainersBySize = (size: string): Container[] => {
  return containers.filter(container => container.size === size);
};

export const getContainersWithRental = (): Container[] => {
  return containers.filter(container => container.rentalPrice !== null);
};
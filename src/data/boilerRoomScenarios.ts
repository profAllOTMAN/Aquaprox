import { BOILER_ROOM_REGIONS, BOILER_ROOM_SCENE } from "./boilerRoomScene";

export type ScenarioStepMedia = {
  kind: "observation" | "equipment";
  image: string;
  label: string;
  location: string;
  productVideo?: string;
  motionVideo: string;
  motionPoster?: string;
};

export type BoilerRoomScenario = {
  id: string;
  index: string;
  shortLabel: string;
  signalLabel: string;
  x: number;
  y: number;
  solutionX: number;
  solutionY: number;
  question: string;
  prompt: string;
  answers: string[];
  correctAnswer: string;
  retryMessage: string;
  assistedHint: string;
  diagnosis: string;
  description: string;
  consequences: string[];
  equipment: string;
  mechanism: string;
  benefit: string;
  curativeAction: string;
  preventiveAction: string;
  correctionSteps: {
    phase: "curative" | "preventive";
    title: string;
    description: string;
    image: string;
    actionLabel: string;
    media?: ScenarioStepMedia;
  }[];
  solution: string;
  equipmentImage: string;
  beforeSceneImage?: string;
  afterSceneImage: string;
  motionVideo: string;
  motionPoster?: string;
  productVideo?: string;
  equipmentLocation?: string;
  equipmentMediaLabel?: string;
  detailImage?: string;
  resultImage?: string;
  diagnosticImage?: string;
  observationVideo?: string;
  imagePosition?: string;
  diagnosticMethod?: string;
  protectedEquipmentImage?: string;
  protectedEquipmentTitle?: string;
  protectedEquipmentDescription?: string;
  proofLabel: string;
  proofValue: string;
  processSteps: string[];
  technicalFacts: string[];
};

export const boilerRoomScenarios: BoilerRoomScenario[] = [
  {
    id: "corrosion-boues",
    index: "01",
    shortLabel: "Boues & corrosion",
    signalLabel: "Dépôts ferreux",
    x: BOILER_ROOM_REGIONS["corrosion-boues"].x,
    y: BOILER_ROOM_REGIONS["corrosion-boues"].y,
    solutionX: 76.5,
    solutionY: 63,
    question: "Que révèle ce dépôt ?",
    prompt: "Observez le filtre en Y ouvert : la matière sombre retenue sur la crépine révèle l’état du réseau.",
    answers: ["Calcaire", "Particules ferreuses", "Sable", "Condensation"],
    correctAnswer: "Particules ferreuses",
    retryMessage: "Bien essayé. Observez sa couleur sombre et sa texture : ce dépôt vient du métal du réseau.",
    assistedHint: "Pensez à ce qu’un aimant peut retenir : cherchez la réponse liée au fer.",
    diagnosis: "Corrosion et embouage",
    description: "La présence de boues et de particules ferreuses révèle une corrosion active et dégrade progressivement les performances du réseau.",
    consequences: ["Corrosion et embouage", "Rendement dégradé", "Usure prématurée des équipements"],
    equipment: "Filtre à barreaux magnétiques inox",
    mechanism: "Capture magnétique",
    benefit: "Des performances durables et moins d’interventions correctives",
    curativeAction: "Désembouage du réseau pour retirer les dépôts existants",
    preventiveAction: "Filtration magnétique inox et traitement filmogène à base de tanins",
    correctionSteps: [
      { phase: "curative", title: "Retirer les boues présentes", description: "Le désembouage évacue les dépôts déjà accumulés pour rétablir la circulation et préparer le réseau.", image: "/assets/tradeshow/equipment/client-reference/desembouage-intervention.png", media: { kind: "equipment", image: "/assets/tradeshow/equipment/client-reference/desembouage-intervention.png", label: "Désembouage · évacuation des boues", location: "Intervention sur le réseau de chauffage", motionVideo: "/assets/tradeshow/motion/logement-higgsfield/radiator-flushing-5s.mp4", motionPoster: "/assets/tradeshow/equipment/client-reference/desembouage-intervention.png" }, actionLabel: "Lancer le désembouage" },
      { phase: "preventive", title: "Bloquer leur retour", description: "Les barreaux magnétiques captent les particules ferreuses et la poche retient les autres boues. Le traitement filmogène complète la protection des métaux.", image: "/assets/tradeshow/equipment/technical/magnetic-filter.png", actionLabel: "Installer la protection" },
    ],
    solution: "L’eau ralentit dans le filtre inox : les barreaux aimantés retiennent le fer et la poche capte les autres boues. Après le désembouage, cette double filtration et le traitement d’eau contribuent à protéger le circuit.",
    equipmentImage: "/assets/tradeshow/equipment/technical/magnetic-filter.png",
    beforeSceneImage: BOILER_ROOM_SCENE.before,
    afterSceneImage: "/assets/tradeshow/scenes-v3/corrosion-boues-eco2l-after-v2.png",
    motionVideo: "/assets/tradeshow/motion/explainers/filter.mp4",
    motionPoster: "/assets/tradeshow/motion/explainers/filter.jpg",
    productVideo: "/assets/tradeshow/motion/magnetic-filter.mp4",
    detailImage: "/assets/tradeshow/equipment/technical/y-strainer-ferrous-diagnostic-v1.png",
    imagePosition: "center",
    proofLabel: "Plage d’utilisation",
    proofValue: "90 °C · 10 bar max.",
    processSteps: ["Désembouer", "Capter les particules", "Protéger durablement"],
    technicalFacts: ["Action curative + préventive", "Captation ferreuse", "Maintenance accessible"],
  },
  {
    id: "air-degazage",
    index: "02",
    shortLabel: "Pression réseau",
    signalLabel: "Pression anormale",
    x: BOILER_ROOM_REGIONS["air-degazage"].x,
    y: BOILER_ROOM_REGIONS["air-degazage"].y,
    solutionX: 65.8,
    solutionY: 65,
    question: "À quoi correspondent les taches, gouttelettes et coulures ?",
    prompt: "Observez les traces et les gouttelettes autour du purgeur, en partie haute du ballon de chauffage.",
    answers: ["Corrosion", "Risque bactériologique", "Problème de pression"],
    correctAnswer: "Problème de pression",
    retryMessage: "Bien essayé. Les gouttelettes et les traces autour du purgeur indiquent que l’équilibre du réseau n’est plus assuré.",
    assistedHint: "Cherchez la réponse liée à une pression insuffisante ou instable, pas à la température.",
    diagnosis: "Pression insuffisante ou instable",
    description: "Les pertes au niveau du purgeur et les variations de volume déséquilibrent le réseau de chauffage.",
    consequences: ["Pression instable", "Circulation perturbée", "Risque d’appoints d’eau répétés"],
    equipment: "Groupe de maintien de pression",
    mechanism: "Maintien automatique de la pression",
    benefit: "Une pression stable et un réseau de chauffage fiable",
    curativeAction: "Contrôle du purgeur et remise à niveau de la pression",
    preventiveAction: "Installation d’un groupe de maintien de pression adapté",
    correctionSteps: [
      { phase: "curative", title: "Remplacer les purgeurs défaillants", description: "Les purgeurs défaillants sont remplacés et la pression correcte du réseau est rétablie.", image: BOILER_ROOM_SCENE.before, actionLabel: "Rétablir la pression" },
      { phase: "preventive", title: "Stabiliser le réseau", description: "Le groupe de maintien de pression absorbe les variations de volume et évite les appoints d’eau répétés.", image: "/assets/tradeshow/equipment/technical/pressure-maintenance-group.png", actionLabel: "Installer le groupe" },
    ],
    solution: "Le groupe de maintien de pression absorbe les variations de volume et maintient automatiquement le réseau dans sa plage de fonctionnement.",
    equipmentImage: "/assets/tradeshow/equipment/technical/pressure-maintenance-group.png",
    beforeSceneImage: BOILER_ROOM_SCENE.before,
    afterSceneImage: "/assets/tradeshow/scenes-v3/pression-after-v3.png",
    motionVideo: "",
    motionPoster: "/assets/tradeshow/motion/explainers/pressure.jpg",
    detailImage: BOILER_ROOM_SCENE.before,
    imagePosition: "92% 20%",
    proofLabel: "Valeur pour l’exploitant",
    proofValue: "Stabilité et continuité de service",
    processSteps: ["Contrôler la fuite", "Rétablir la pression", "Maintenir automatiquement"],
    technicalFacts: ["Action curative + préventive", "Pression régulée", "Appoints d’eau limités"],
  },
  {
    id: "entartrage",
    index: "03",
    shortLabel: "Tartre",
    signalLabel: "Dépôt calcaire",
    x: BOILER_ROOM_REGIONS.entartrage.x,
    y: BOILER_ROOM_REGIONS.entartrage.y,
    solutionX: 9,
    solutionY: 62,
    question: "Quel désordre observez-vous ?",
    prompt: "Observez la manchette test démontable et l’intérieur de la canalisation : quel dépôt réduit le passage de l’eau ?",
    answers: ["Corrosion", "Dépôt calcaire", "Présence d’air", "Pression excessive"],
    correctAnswer: "Dépôt calcaire",
    retryMessage: "Bien tenté. Observez la matière claire et dure qui réduit le passage de l’eau.",
    assistedHint: "Ce dépôt minéral est produit par une eau dure : cherchez la réponse liée au calcaire.",
    diagnosis: "Entartrage de l’installation",
    description: "La manchette test démontable rend le dépôt visible. Le tartre réduit le diamètre utile des canalisations et recouvre les surfaces d’échange, ce qui augmente la consommation d’énergie.",
    consequences: ["Échange thermique dégradé", "Consommation accrue", "Équipements fragilisés"],
    equipment: "Adoucisseur d’eau",
    mechanism: "Échange ionique",
    benefit: "Un meilleur échange thermique et une consommation maîtrisée",
    curativeAction: "Détartrage des surfaces et équipements déjà touchés",
    preventiveAction: "Installation ou remplacement de l’adoucisseur",
    correctionSteps: [
      { phase: "curative", title: "Enlever le calcaire existant", description: "Le détartrage nettoie d’abord l’échangeur à plaques et les surfaces déjà recouvertes afin de restaurer le transfert de chaleur.", image: "/assets/tradeshow/equipment/client-reference/manchette-test-entartrage.png", actionLabel: "Détartrer l’installation" },
      { phase: "preventive", title: "Traiter l’eau en amont", description: "L’adoucisseur réduit ensuite la dureté de l’eau avant le préparateur ECS pour limiter la formation de nouveaux dépôts.", image: "/assets/tradeshow/equipment/technical/water-softener-hero.png", actionLabel: "Installer l’adoucisseur" },
    ],
    solution: "Après détartrage, la résine échange les ions calcium et magnésium contre des ions sodium. L’eau adoucie limite les nouveaux dépôts en amont de l’ECS. Le sel régénère la résine lors d’un cycle distinct ; l’adoucisseur ne retire pas le tartre déjà formé.",
    equipmentImage: "/assets/tradeshow/equipment/technical/water-softener.jpg",
    beforeSceneImage: BOILER_ROOM_SCENE.before,
    afterSceneImage: "/assets/tradeshow/scenes-v3/entartrage-simplex-after-v4.png",
    motionVideo: "/assets/tradeshow/motion/explainers/softener.mp4",
    motionPoster: "/assets/tradeshow/motion/explainers/softener.jpg",
    productVideo: "/assets/tradeshow/motion/water-softener-product-loop-v2.mp4",
    detailImage: "/assets/tradeshow/equipment/client-reference/manchette-test-entartrage.png",
    imagePosition: "30% center",
    diagnosticMethod: "Une manchette test démontable permet d’observer directement l’entartrage et d’évaluer l’intérêt d’un traitement adapté.",
    protectedEquipmentImage: "/assets/tradeshow/equipment/client-reference/preparateur-ecs-1500l.png",
    protectedEquipmentTitle: "Préparateur ECS · échangeur à plaques + ballon 1 500 L",
    protectedEquipmentDescription: "L’échangeur à plaques transfère la chaleur et le ballon stocke l’eau chaude. Le tartre sur les plaques freine l’échange thermique : l’adoucisseur protège cette production en traitant l’eau en amont.",
    proofLabel: "Valeur pour le site",
    proofValue: "Moins d’énergie perdue",
    processSteps: ["Détartrer", "Adoucir l’eau", "Préserver l’échange"],
    technicalFacts: ["Résine échangeuse d’ions", "Régénération au sel", "2–8 bar · 2–40 °C (DN50)"],
  },
  {
    id: "conditionnement",
    index: "04",
    shortLabel: "Qualité d’eau",
    signalLabel: "Manchette corrodée",
    x: BOILER_ROOM_REGIONS.conditionnement.x,
    y: BOILER_ROOM_REGIONS.conditionnement.y,
    solutionX: 34.8,
    solutionY: 61,
    question: "Que révèle la manchette témoin ?",
    prompt: "Observez la corrosion visible dans la manchette témoin du circuit fermé de chauffage.",
    answers: ["Absence ou insuffisance de traitement d’eau", "Excès de température", "Présence de légionella"],
    correctAnswer: "Absence ou insuffisance de traitement d’eau",
    retryMessage: "Regardez la rouille et les piqûres : c’est la surface métallique de la manchette qui est attaquée.",
    assistedHint: "Cherchez la réponse liée à l’absence d’un film protecteur sur les surfaces métalliques.",
    diagnosis: "Protection chimique insuffisante",
    description: "La manchette témoin montre que les surfaces métalliques restent exposées lorsque le traitement d’eau est absent, insuffisant ou inadapté.",
    consequences: ["Risque de percement", "Dégradation de la qualité d’eau", "Panne du circuit de chauffage"],
    equipment: "Traitement filmogène et poste de dosage",
    mechanism: "Film protecteur sur les métaux",
    benefit: "Des surfaces protégées et une corrosion suivie dans le temps",
    curativeAction: "Contrôle des coupons et correction de la qualité d’eau",
    preventiveAction: "Traitement filmogène suivi, injecté par le poste de dosage",
    correctionSteps: [
      { phase: "preventive", title: "Former un film protecteur", description: "Le traitement filmogène forme une barrière protectrice sur les surfaces internes. Le poste de dosage assure une injection adaptée et suivie.", image: "/assets/tradeshow/equipment/technical/film-dosing-station-v2.png", actionLabel: "Activer le traitement filmogène" },
    ],
    solution: "Dans le circuit fermé de chauffage, le poste de dosage injecte le traitement ECO²Protect L. Ses molécules filmogènes protègent les surfaces métalliques. Le contrôle de l’eau et des manchettes permet d’ajuster le dosage et de suivre cette action progressive.",
    equipmentImage: "/assets/tradeshow/equipment/technical/film-dosing-station-v2.png",
    beforeSceneImage: BOILER_ROOM_SCENE.before,
    afterSceneImage: "/assets/tradeshow/scenes-v3/conditionnement-connected-v2.png",
    motionVideo: "/assets/tradeshow/motion/film-dosing-corrected-5s.mp4",
    motionPoster: "/assets/tradeshow/equipment/technical/film-dosing-clean-v3.png",
    detailImage: "/assets/tradeshow/equipment/technical/corrosion-witness-v2.png",
    imagePosition: "center 35%",
    proofLabel: "Bénéfice réseau",
    proofValue: "Protection multi-métaux suivie",
    processSteps: ["Observer les coupons", "Corriger le traitement", "Maintenir le film"],
    technicalFacts: ["Coupons de contrôle", "Film protecteur", "Dosage suivi"],
  },
];

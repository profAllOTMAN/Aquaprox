import type { ScenarioStepMedia } from "./boilerRoomScenarios";
import { LOGEMENT_SCENE } from "./otherZoneScenes";

// Client backlog, Logement rows 8–11. Keep observation, curative service and preventive equipment distinct.
export const LOGEMENT_MEDIA = {
  "radiateur-emboue": {
    curative: {
      kind: "equipment",
      image: LOGEMENT_SCENE.before,
      label: "Désembouage du radiateur",
      location: "Logement · nettoyage du réseau de chauffage",
      motionVideo: "/assets/tradeshow/motion/logement-higgsfield/r05-radiator-flushing-5s.mp4",
      motionPoster: "/assets/tradeshow/equipment/technical/r05-radiator-flushing-higgsfield-start.png",
    },
    preventive: {
      kind: "equipment",
      image: "/assets/tradeshow/equipment/technical/magnetic-filter-loop-poster.jpg",
      label: "Filtre désemboueur · conditionnement ECO²L",
      location: "Chaufferie · filtration sur retour",
      productVideo: "/assets/tradeshow/motion/magnetic-filter.mp4",
      motionVideo: "/assets/tradeshow/motion/film-dosing-corrected-5s.mp4",
      motionPoster: "/assets/tradeshow/equipment/technical/film-dosing-clean-v3.png",
    },
  },
  "douche-entartrage": {
    curative: {
      kind: "equipment",
      image: LOGEMENT_SCENE.before,
      label: "Détartrage des dépôts existants",
      location: "Salle de bain · paroi de douche",
      productVideo: "/assets/tradeshow/motion/logement-higgsfield/shower-descaling-5s.mp4",
      motionVideo: "/assets/tradeshow/motion/logement-higgsfield/shower-descaling-5s.mp4",
      motionPoster: "/assets/tradeshow/motion/explainers/descaling.jpg",
    },
    preventive: {
      kind: "equipment",
      image: "/assets/tradeshow/equipment/technical/water-softener-simplex-loop-poster.jpg",
      label: "Adoucisseur d’eau",
      location: "Local technique commun · adoucissement en amont",
      productVideo: "/assets/tradeshow/motion/water-softener-product-loop-v2.mp4",
      motionVideo: "/assets/tradeshow/motion/explainers/softener.mp4",
      motionPoster: "/assets/tradeshow/motion/explainers/softener.jpg",
    },
  },
  "lavabo-legionelle": {
    curative: {
      kind: "equipment",
      image: "/assets/tradeshow/equipment/technical/probio-physical-v2.png",
      productVideo: "/assets/tradeshow/motion/logement-higgsfield/probio-equipment-5s.mp4",
      label: "Kit PROBIO · désinfection curative",
      location: "Local ECS commun · kit de chloration du client",
      motionVideo: "/assets/tradeshow/motion/explainers/probio.mp4",
      motionPoster: "/assets/tradeshow/motion/explainers/probio.jpg",
    },
    preventive: {
      kind: "equipment",
      image: "/assets/tradeshow/zones/sink-observation-after-v3.png",
      label: "Lavabo · eau chaude rétablie",
      location: "Logement · contrôle du point de puisage",
      motionVideo: "",
      motionPoster: "/assets/tradeshow/zones/sink-observation-after-v3.png",
    },
  },
} satisfies Record<string, { curative: ScenarioStepMedia; preventive: ScenarioStepMedia }>;

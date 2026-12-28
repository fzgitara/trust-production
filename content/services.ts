/**
 * Language-neutral facts for the service pages, taken from the `provides`
 * lists in content/events.ts. Keys match the service ids in the dictionaries.
 */
export const serviceFacts: Record<
  string,
  { equipment: string[]; eventSlugs: string[] }
> = {
  "sound-system": {
    equipment: [
      "Turbosound TLX 84",
      "Turbosound TMS 153",
      "Turbosound IQ 15",
      "Turbosound Madrid 218B",
      "Subwoofer D&B J-Sub",
      "Subwoofer JBL SRX728s / SRX718s",
      "Huper AK15",
      "Yamaha DBR15",
      "Midas M32 Live",
      "DBX / Lake system management",
    ],
    eventSlugs: ["manafesto_2026", "enterance_2026", "the_verdictavia", "shorprinks"],
  },
  stage: {
    equipment: [
      "Stage flooring 8x6 - 8x10 m",
      "Stage level drum 3x8 m",
      "Stage FOH 6x4 m",
      "Rigging 4x8 - 10x16 m",
      "Rigging tower 8x2 m",
      "Barricade",
    ],
    eventSlugs: ["enterance_2026", "the_verdictavia", "pit_fest_9", "aeternforseven", "rayantara_59"],
  },
  lighting: {
    equipment: [
      "Moving Beam XMLITE LLP400",
      "Parled 54x3W RGB",
      "Parled 10x18W RGB",
      "Fresnel Unilumin 200W",
      "Strobe Atomic 1000W",
      "Follow spot Skylight 1000W",
      "Hazer 1500W",
      "Avolites Tiger Touch II",
    ],
    eventSlugs: ["manafesto_2026", "enterance_2026", "the_verdictavia", "shorprinks", "aeternforseven", "rayantara_59"],
  },
};

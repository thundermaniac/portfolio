export const CARBON_ADS: { serve: string; placement: string } | null = null

type AdPlacement = "home" | "blocks" | "components" | "craft"

export const AD_PLACEMENTS: Record<AdPlacement, boolean> = {
  home: false,
  blocks: false,
  components: false,
  craft: false,
}

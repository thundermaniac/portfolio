import type { SocialProfile } from "@/features/portfolio/types/social-links"

export const SOCIAL = {
  github: {
    title: "GitHub",
    handle: "thundermaniac",
    href: "https://github.com/thundermaniac",
    sameAs: true,
  },
  linkedin: {
    title: "LinkedIn",
    handle: "hariharan-sm-72a025268",
    href: "https://linkedin.com/in/hariharan-sm-72a025268",
    sameAs: true,
  },
} satisfies Record<string, SocialProfile>

export type SocialName = keyof typeof SOCIAL
export type SocialLink = SocialProfile & { name: SocialName }
export const SOCIAL_LINKS: SocialLink[] = (
  Object.entries(SOCIAL) as [SocialName, SocialProfile][]
).map(([name, profile]) => ({ name, ...profile }))

import Link from "next/link"

import { Separator } from "@/components/ui/separator"
import { NavItemGitHub } from "@/components/nav-item-github"
import { ThemeToggle } from "@/components/theme-toggle"
import { USER } from "@/features/portfolio/data/user"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 h-(--header-height) max-w-screen overflow-x-clip bg-background px-2 pt-1">
      <div className="screen-line-top screen-line-bottom mx-auto flex h-full items-center gap-2 border-x border-x-line pr-2 pl-4 after:z-1 sm:gap-4 md:max-w-5xl">
        <Link href="/" aria-label="Home" className="font-medium tracking-tight">
          {USER.displayName}
        </Link>
        <span className="hidden text-sm text-muted-foreground sm:inline">
          {USER.jobTitle}
        </span>
        <div className="flex-1" />
        <a
          href="https://drive.google.com/file/d/1OYmbbUKH2yfoDhZ5UnPQViYqj124n6A5/view?usp=sharing"
          target="_blank"
          rel="noreferrer"
          className="text-sm font-medium underline-offset-4 hover:underline"
        >
          Resume
        </a>
        <Separator orientation="vertical" className="mx-2 data-vertical:h-5 data-vertical:self-center" />
        <NavItemGitHub />
        <Separator orientation="vertical" className="mx-2 data-vertical:h-5 data-vertical:self-center" />
        <ThemeToggle />
      </div>
    </header>
  )
}

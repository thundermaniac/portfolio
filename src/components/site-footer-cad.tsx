import { USER } from "@/features/portfolio/data/user"

export function SiteFooterCad() {
  return (
    <footer className="mx-auto max-w-3xl px-4 py-10 text-sm text-muted-foreground">
      <div className="flex flex-col gap-2 border-t border-line pt-6">
        <p>
          © {new Date().getFullYear()} {USER.displayName} · {USER.jobTitle} ·{" "}
          {USER.address}
        </p>
        <p>
          15-day notice period · Open to relocation
          (Bangalore/Chennai/Hyderabad) · Open to freelance projects ·{" "}
          <a
            className="underline underline-offset-4"
            href="https://drive.google.com/file/d/1OYmbbUKH2yfoDhZ5UnPQViYqj124n6A5/view?usp=sharing"
            target="_blank"
            rel="noreferrer"
          >
            Download resume
          </a>
        </p>
        <p className="text-xs">
          Built with Next.js. Template based on{" "}
          <a
            className="underline underline-offset-4"
            href="https://github.com/ncdai/chanhdai.com"
            target="_blank"
            rel="noreferrer"
          >
            ncdai/chanhdai.com
          </a>{" "}
          (MIT License).
        </p>
      </div>
    </footer>
  )
}

import { Caveat } from "next/font/google"
import { GeistMono } from "geist/font/mono"
import { GeistSans } from "geist/font/sans"
import { GeistSerif } from "geist/font/serif"

const fontHandwritten = Caveat({
  weight: "400",
  display: "swap",
  variable: "--font-handwritten",
})

export const fontVariables = [
  GeistSans.variable,
  GeistMono.variable,
  GeistSerif.variable,
  fontHandwritten.variable,
  "[--font-sans:var(--font-geist-sans)]",
  "[--font-serif:var(--font-geist-serif)]",
  "[--font-mono:var(--font-geist-mono)]",
].join(" ")

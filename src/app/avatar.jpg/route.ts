import { AVATAR_JPEG_BASE64 } from "@/lib/avatar-image"

export const revalidate = false
export const dynamic = "force-static"
export const dynamicParams = false

/**
 * Serves Hari's avatar at /avatar.jpg from the embedded base64 JPEG
 * (see src/lib/avatar-image.ts). A route handler is used instead of
 * public/avatar.jpg because the repo's snapshot push is text-only and
 * cannot upload binary files.
 */
export function GET() {
  const buffer = Buffer.from(AVATAR_JPEG_BASE64, "base64")

  return new Response(new Uint8Array(buffer), {
    status: 200,
    headers: {
      "Content-Type": "image/jpeg",
      "Content-Length": String(buffer.length),
      "Cache-Control": "public, max-age=604800, stale-while-revalidate=86400",
    },
  })
}

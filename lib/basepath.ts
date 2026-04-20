/**
 * The basePath from next.config.ts, available at runtime.
 * Use this to prefix raw URLs that bypass Next.js (video src, fetch calls).
 * Next.js <Image> and <Link> handle basePath automatically — don't prefix those.
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

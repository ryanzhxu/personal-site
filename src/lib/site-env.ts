/**
 * Which deployment this build is for.
 *
 * Set by CI: the staging job runs the build with SITE_ENV=staging, the
 * production job does not set it at all. Read at build time only — this is a
 * static export, so there is no runtime to check.
 */
export const isStaging = process.env.SITE_ENV === "staging";

/**
 * SANOJZ IELTS STUDIO — Core Configuration
 * ---------------------------------------------------------
 * HOW TO CHANGE YOUR PRIVATE ACCESS KEY:
 * 1. Open access.html in your browser and click "Key Hash Generator"
 *    at the bottom of the login card (or use any SHA-256 generator).
 * 2. Enter your secret private key and copy the generated SHA-256 hash.
 * 3. Replace PRIVATE_KEY_HASH below with your new hash.
 *
 * Default Private Key (change before publishing!):
 *   SANOJZ-IELTS-2026
 */
window.IELTS_CONFIG = {
  studioName: "Sanojz IELTS Studio",
  instructorName: "Sanojz",
  tagline: "Private Mastery Portal — Reading, Writing, Listening & Speaking",

  // SHA-256 hash of "SANOJZ-IELTS-2026"
  PRIVATE_KEY_HASH: "21c0e6700450110b53dd1e6a262d668ca6bdd2c90152d98d835810a46278b651",

  // Session storage keys
  AUTH_STORAGE_KEY: "sanojz_ielts_auth_token_v1",
  PROGRESS_STORAGE_KEY: "sanojz_ielts_progress_v1",
  CUSTOM_RESOURCES_KEY: "sanojz_ielts_custom_resources_v1",
  THEME_STORAGE_KEY: "sanojz_ielts_theme_v1",
  BEGINNER_MODE_KEY: "sanojz_ielts_beginner_mode_v1",
  PRESENTATION_MODE_KEY: "sanojz_ielts_presentation_mode_v1",

  // Session duration in hours (24 hours by default when "Remember on this device" is checked)
  REMEMBER_HOURS: 24
};

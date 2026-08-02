/**
 * Higgsfield media manifest — every image and video on this site.
 *
 * All assets were generated for this project (nothing is stock or placeholder)
 * and are served from Higgsfield's CDN. Each entry records the Higgsfield
 * job/media ID it came from so any asset can be traced back or regenerated.
 *
 * Swapping to self-hosted files: download each URL into /public/media and
 * change the values below to `/media/<file>.<ext>`. Nothing else references
 * these URLs directly.
 */

const GEN = 'https://d8j0ntlcm91z4.cloudfront.net/user_3ArXwgEeD1xQGXdR1TTe34uoXot'
const UP = 'https://d2ol7oe51mr4n9.cloudfront.net/user_3ArXwgEeD1xQGXdR1TTe34uoXot'

export const ASSETS = {
  // --- Category hero stills (nano_banana_pro, 2752x1536) -------------------
  stills: {
    // 58dd3ac7-9a4e-4d86-a8a2-4ea3d1306ae5
    luxury: `${GEN}/hf_20260802_145500_58dd3ac7-9a4e-4d86-a8a2-4ea3d1306ae5.png`,
    // e5e41883-61eb-4c55-9de2-eb439ab45874
    family: `${GEN}/hf_20260802_145503_e5e41883-61eb-4c55-9de2-eb439ab45874.png`,
    // 6312ced4-b73a-4546-9952-cb08615ed5a9
    commercial: `${GEN}/hf_20260802_145506_6312ced4-b73a-4546-9952-cb08615ed5a9.png`,
    // 5bc02928-3506-4af0-b42d-ec2e3e8289ff
    hospitality: `${GEN}/hf_20260802_145509_5bc02928-3506-4af0-b42d-ec2e3e8289ff.png`,
  },

  // --- Category clips (seedance_2_0, image-to-video from the still above,
  //     1920x1080, 5.03s, silent) ------------------------------------------
  clips: {
    // 13ce87b8-4827-409a-a6a6-60d9bc17ace3 — slow reveal push
    luxury: `${GEN}/hf_20260802_145624_13ce87b8-4827-409a-a6a6-60d9bc17ace3.mp4`,
    // 726c6e03-ff05-49eb-9d45-a323b3eba2a2 — drone orbit / walk-up
    family: `${GEN}/hf_20260802_145628_726c6e03-ff05-49eb-9d45-a323b3eba2a2.mp4`,
    // 34a7d6c2-f2ba-4521-b899-1232e8d10f82 — rising drone reveal
    commercial: `${GEN}/hf_20260802_145644_34a7d6c2-f2ba-4521-b899-1232e8d10f82.mp4`,
    // f9339bcf-7bf8-49d0-9f5c-e3148ad9a41c — lateral glide
    hospitality: `${GEN}/hf_20260802_145635_f9339bcf-7bf8-49d0-9f5c-e3148ad9a41c.mp4`,
  },

  // --- Brand / texture plates ---------------------------------------------
  textures: {
    // 2690aa42-fdbb-43cc-95a3-31f90c9b4ab2 — rooftop motion-blur trail
    trail: `${GEN}/hf_20260802_145516_2690aa42-fdbb-43cc-95a3-31f90c9b4ab2.png`,
    // d8aa01ab-6cb3-4683-ad62-10885b77971a — architectural line drawing
    lines: `${GEN}/hf_20260802_145519_d8aa01ab-6cb3-4683-ad62-10885b77971a.png`,
    // b7c4958e-6275-4523-91fe-2baf2f5fda7c — soft lens flare
    flare: `${GEN}/hf_20260802_145521_b7c4958e-6275-4523-91fe-2baf2f5fda7c.png`,
  },

  // Aperture/frame glyph. Generated as 90837650-cd55-43de-b4ed-29cff5a9b0ef,
  // background removed to a29d8057-0c37-4431-8dba-314cb3191d58, then trimmed
  // to its alpha bounds and recoloured to the accent — bundled locally so the
  // favicon and loading mark never wait on a third-party request.
  logoMark: '/favicon.png',

  /**
   * The showreel master. All four category clips concatenated in order with
   * hard cuts — no crossfades, no transitions. Built with ffmpeg (normalised
   * to 1920x1080/30fps, then stream-copied through the concat demuxer, so the
   * cut points below are exact), uploaded as Higgsfield media
   * 658228b4-9dc5-4662-8e03-f3447a7b53c1.
   *
   * Total runtime 20.134s. Each clip is 5.034s.
   */
  showreel: `${UP}/658228b4-9dc5-4662-8e03-f3447a7b53c1.mp4`,
  showreelPoster: `${GEN}/hf_20260802_145500_58dd3ac7-9a4e-4d86-a8a2-4ea3d1306ae5.png`,
}

/**
 * Exact cut boundaries in the concatenated showreel, in seconds.
 * The showreel overlay switches cards off the video's own `timeupdate`
 * against these marks — never off scroll position.
 */
export const REEL_TIMESTAMPS = [
  { index: 0, start: 0.0, end: 5.034 }, // 01 Luxury estate
  { index: 1, start: 5.034, end: 10.068 }, // 02 Family residential
  { index: 2, start: 10.068, end: 15.102 }, // 03 Commercial
  { index: 3, start: 15.102, end: 20.134 }, // 04 Hospitality
]

export const REEL_DURATION = 20.134

/**
 * Example pieces — one per property type.
 *
 * These are demonstrations, not client work, and are labelled as such. `still`
 * stands in for the kind of photo a client sends; `clip` is the animation
 * produced from it. No project names, locations, clients or delivery claims
 * appear here — none were supplied by the business.
 */
export const PORTFOLIO = [
  {
    id: 'luxury',
    category: 'Luxury',
    title: 'Luxury estate',
    caption: 'Exterior still, animated into an approach.',
    still: ASSETS.stills.luxury,
    clip: ASSETS.clips.luxury,
  },
  {
    id: 'family',
    category: 'Residential',
    title: 'Family residential',
    caption: 'Standard listing photo, animated into a walk-up.',
    still: ASSETS.stills.family,
    clip: ASSETS.clips.family,
  },
  {
    id: 'commercial',
    category: 'Commercial',
    title: 'Commercial & office',
    caption: 'Elevation still, animated into a rising reveal.',
    still: ASSETS.stills.commercial,
    clip: ASSETS.clips.commercial,
  },
  {
    id: 'hospitality',
    category: 'Hospitality',
    title: 'Hospitality & short-let',
    caption: 'Amenity still, animated into a lateral glide.',
    still: ASSETS.stills.hospitality,
    clip: ASSETS.clips.hospitality,
  },
]

export const PORTFOLIO_FILTERS = ['All', 'Luxury', 'Residential', 'Commercial', 'Hospitality']

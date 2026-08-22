/**
 * Centralised media constants.
 *
 * Every asset below is a temporary, properly-licensed placeholder
 * (Mixkit Free Stock Video License / Pexels License — both permit
 * commercial use, no attribution required). They are wired through
 * this single file on purpose: swap the client's real photography
 * and film footage in here and the whole site updates.
 */

const pexels = (id: number, w = 1600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

/** Looping background film — shared by the intro sequence and the hero. */
export const HERO_VIDEO_SRC =
  "https://assets.mixkit.co/videos/5217/5217-720.mp4";

export const photos = {
  receptionHall: pexels(17206153), // reception hall, florals, natural light
  receptionTable: pexels(34597463), // candlelit table, champagne, string lights
  floralVase: pexels(31500320), // elegant spring arrangement
  floralBouquet: pexels(34989978), // bouquet, soft pastel tones
  brideForest: pexels(16910979), // bridal portrait, natural light
  bridePortrait: pexels(11439330), // bridal portrait, ornate interior
  conferenceRoom: pexels(5103610), // modern elegant conference room
};

export const posterGradient =
  "linear-gradient(160deg, #100D0B 0%, #211B16 45%, #2A2420 100%)";

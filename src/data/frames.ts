const files = import.meta.glob<string>("../Assets/frames/*.webp", {
  eager: true,
  import: "default",
});
export const frames = [
  [
    "mirror",
    "Harsh in a brown jacket reflected in a carved mirror",
    "Having a moment",
  ],
  ["street", "A cap under a row of streetlights", "After hours"],
  ["bike", "Harsh beside a motorcycle", "Two wheels"],
  ["desert", "Harsh silhouetted against the sunset over sand", "The quiet bit"],
  ["hat", "Harsh laughing in a pointed hat", "Wizard mode"],
  ["car", "Harsh on the bonnet of a car", "Off duty"],
  ["palace", "Palace architecture under a blue sky in Udaipur", "Udaipur"],
  ["puppy", "Close-up of a puppy", "Tiny teeth"],
  ["blue", "Harsh in a blue shirt under the lights", "Out of focus"],
  ["dashboard", "Music playing on a dashboard at night", "On repeat"],
  ["road", "Harsh in profile on a lamp-lit road", "Past sunset"],
  [
    "portrait",
    "Harsh Sharma looking back over his shoulder",
    "In my own world",
  ],
].map(([slug, alt, caption]) => ({
  slug,
  alt,
  caption,
  thumb: files[`../Assets/frames/${slug}-480.webp`],
  full: files[`../Assets/frames/${slug}-960.webp`],
}));

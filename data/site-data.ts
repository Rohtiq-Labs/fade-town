export const SITE_NAME = "Fade Town";
export const SITE_TAGLINE = "Fades · Cuts · Grooming · Riyadh";
export const INSTAGRAM_HANDLE = "fadetown.sa";

export const FRESHA_URL =
  "https://www.fresha.com/en/a/fadetown-riyadh-mpw3-82-fpnf5t4g";
export const INSTAGRAM_URL = "https://www.instagram.com/fadetown.sa/";

export const STUDIO_ADDRESS_FULL =
  "Fade Town Barber Shop, MPW3+82, Al Wurud, Riyadh, Riyadh Province, Saudi Arabia";

export const STUDIO_ADDRESS = {
  line1: "صالون فيد تاون · Fade Town Barber Shop",
  line2: "MPW3+82, Al Wurud",
  line3: "Riyadh, Saudi Arabia",
} as const;

export const STUDIO_HOURS = {
  days: "Daily",
  times: "12pm – 12am",
} as const;

const STUDIO_COORDS = "24.6958445,46.7026152";

export const MAPS_URL =
  "https://www.google.com/maps/place/Fade+town+barber+shop/@24.6958445,46.7026152,17z/data=!4m6!3m5!1s0x3e2f032dd526eb05:0xc600706bcd12e38f!8m2!3d24.6958445!4d46.7026152!16s%2Fg%2F11xmcq6xhh";
export const MAP_EMBED_URL = `https://maps.google.com/maps?q=${STUDIO_COORDS}&z=17&hl=en&output=embed`;
export const FADEZY_URL = "https://fadezy.rohtiqlabs.com/";

export const HERO_VIDEO_SRC = "/assets/videos/gal-03.mp4";
export const HERO_EYEBROW = "Riyadh · Al Wurud";

export const NAV_LINKS = [
  { href: "#services", label: "Services" },
  { href: "#gallery", label: "Gallery" },
  { href: "#booking", label: "Book now" },
  { href: "#location", label: "Find us" },
] as const;

export const TICKER_ITEMS = [
  { before: "", bold: "5.0", after: " Rated" },
  { before: "", bold: "Haircuts", after: " · Fades · Grooming" },
  { before: "Al Wurud, ", bold: "Riyadh", after: "" },
  { before: "Daily ", bold: "12pm – 12am", after: "" },
  { before: "Book via ", bold: "Fresha", after: "" },
  { before: "", bold: "Best Barber", after: " in Riyadh" },
  { before: "", bold: "Premium", after: " Service" },
] as const;

export const ABOUT_BODY =
  "Fade Town is Riyadh's premier destination for precision cuts, fades, and grooming. Where traditional barbering meets modern technique, every visit is tailored to leave you polished and confident.";

export const SERVICES = [
  {
    num: "01",
    name: "Haircut",
    desc: "Skin · Low · Mid · High",
    price: "From SAR 69",
    duration: "45 min",
  },
  {
    num: "02",
    name: "Beard trim",
    desc: "Shape · Define · Clean lines",
    price: "From SAR 46",
    duration: "45 min",
  },
  {
    num: "03",
    name: "Classic package",
    desc: "Cut + Beard + Wash",
    price: "From SAR 138",
    duration: "1 hr",
  },
  {
    num: "04",
    name: "Platinum package",
    desc: "Full grooming experience",
    price: "From SAR 172",
    duration: "90 min",
  },
] as const;

const galleryVideoSrc = (filename: string) =>
  `/assets/videos/gallery/${encodeURIComponent(filename)}`;

export const GALLERY_VIDEOS = [
  {
    src: galleryVideoSrc("gal-01.mp4"),
    alt: "Precision fade at Fade Town",
    className: "tall",
  },
  {
    src: galleryVideoSrc("gal-02.mp4"),
    alt: "Fresh cut at Fade Town",
    className: "",
  },
  {
    src: galleryVideoSrc("gal-03.mp4"),
    alt: "Clean fade details at Fade Town",
    className: "",
  },
  {
    src: galleryVideoSrc("gal-04.mp4"),
    alt: "Beard grooming at Fade Town",
    className: "",
  },
  {
    src: galleryVideoSrc("gal-05.mp4"),
    alt: "Barber session at Fade Town",
    className: "",
  },
] as const;

export const PRELOAD_VIDEO_SRCS = [
  HERO_VIDEO_SRC,
  ...GALLERY_VIDEOS.map((video) => video.src),
] as const;

export const BOOKING_TIMES = [
  "12:00",
  "14:00",
  "16:00",
  "18:00",
  "20:00",
  "22:00",
] as const;

export const BOOKING_SERVICES = [
  "Haircut — from SAR 69",
  "Beard trim — from SAR 46",
  "Classic package — from SAR 138",
  "Platinum package — from SAR 172",
] as const;

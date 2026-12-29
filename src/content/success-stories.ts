export const successStoryVideos = [
  "7708071342003817749", "7702163202099989781", "7685388132522511636",
  "7701725633784876308", "7677997875992825108", "7673947527082675477",
  "7648705034682764564", "7647948839583763732", "7647562901821082900",
  "7642365806273187093", "7641960730446564628", "7640141430672919829",
  "7639405468267449621",
] as const;

export const localSuccessStoryVideos = [
  "story-01.mp4", "story-02.mp4", "story-03.mp4", "story-04.mp4",
  "story-05.mp4", "story-06.mp4", "story-07.mp4", "story-08.mp4",
  "story-09.mp4", "story-10.mp4", "story-11.mp4", "story-12.mp4",
] as const;

export const officialTikTokProfile = "https://www.tiktok.com/@aung.myo.htoo874";

export function tikTokVideoUrl(id: string) {
  return `${officialTikTokProfile}/video/${id}`;
}

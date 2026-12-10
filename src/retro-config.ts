import StartStopContinue from "./components/start-stop-continue";
import LikedLearned from "./components/liked-learned";
import Starfish from "./components/starfish";
import WhatWentWell from "./components/what-went-well";
import { RetroTheme } from "./themes/retro-theme";

const stopStartContinue = {
  id: "start-stop-continue",
  name: "Start, Stop, Continue",
  categories: [
    { id: "start", name: "Start" },
    { id: "stop", name: "Stop" },
    { id: "continue", name: "Continue" },
  ],
  view: StartStopContinue,
};

const likedLearnedLackedLonged = {
  id: "liked-learned-lacked-longed",
  name: "Liked, Learned, Lacked, Longed for",
  categories: [
    { id: "liked", name: "Liked" },
    { id: "learned", name: "Learned" },
    { id: "lacked", name: "Lacked" },
    { id: "longed", name: "Longed for" },
  ],
  view: LikedLearned,
};

const starfish = {
  id: "starfish",
  name: "Starfish",
  categories: [
    { id: "more-of", name: "More Of" },
    { id: "keep-doing", name: "Keep Doing" },
    { id: "start-doing", name: "Start Doing" },
    { id: "stop-doing", name: "Stop Doing" },
    { id: "less-of", name: "Less Of" },
  ],
  view: Starfish,
};

const whatWentWell = {
  id: "what-went-well",
  name: "What Went Well",
  categories: [
    { id: "went-well", name: "What Went Well" },
    { id: "not-so-well", name: "What Didn't Go So Well" },
    { id: "blockers", name: "What Were Blockers" },
    { id: "wished-we-had", name: "What Do We Wish We Had" },
    { id: "shout-outs", name: "Shout Outs" },
  ],
  view: WhatWentWell,
};

export const retroConfig = [
  stopStartContinue,
  likedLearnedLackedLonged,
  starfish,
  whatWentWell,
];
export const themeConfig = [
  { themeName: "Christmas", theme: RetroTheme.Christmas },
  { themeName: "Autotrader", theme: RetroTheme.Autotrader },
];

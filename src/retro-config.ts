import StartStopContinue from "./components/start-stop-continue";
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
  view: StartStopContinue,
};

export const retroConfig = [stopStartContinue, likedLearnedLackedLonged];
export const themeConfig = [
  { themeName: "Christmas", theme: RetroTheme.Christmas },
  { themeName: "AutoTrader", theme: RetroTheme.Autotrader },
];

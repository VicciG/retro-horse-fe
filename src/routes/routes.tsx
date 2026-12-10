import { BrowserRouter, Routes, Route } from "react-router";
import StartStopContinue from "../components/start-stop-continue";
import StartRetroPage from "../pages/start-retro.page";
import RetroSessionPage from "../pages/retro-session.page";
import LikedLearned from "../components/liked-learned";
import Starfish from "../components/starfish";
import WhatWentWell from "../components/what-went-well";

const RetroHorseRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StartRetroPage />} />
        <Route
          path="/start-stop-continue"
          element={<StartStopContinue tickets={[]} />}
        />
        <Route path="/liked-learned" element={<LikedLearned tickets={[]} />} />
        <Route path="/starfish" element={<Starfish tickets={[]} />} />
        <Route path="/what-went-well" element={<WhatWentWell tickets={[]} />} />
        <Route path="/session/:retroId" element={<RetroSessionPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default RetroHorseRoutes;

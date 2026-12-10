import { BrowserRouter, Routes, Route } from "react-router";
import StartStopContinue from "../components/start-stop-continue";
import StartRetroPage from "../pages/start-retro.page";
import RetroSessionPage from "../pages/retro-session.page";

const RetroHorseRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StartRetroPage />} />
        {/* <Route path="/liked-learned" element={<HomePage />} /> */}
        {/* <Route path="/starfish" element={<HomePage />} /> */}
        <Route
          path="/start-stop-continue"
          element={<StartStopContinue tickets={[]} />}
        />
        <Route path="/session/:retroId" element={<RetroSessionPage />} />
        {/* <Route path="/what-went-well" element={<HomePage />} /> */}
      </Routes>
    </BrowserRouter>
  );
};

export default RetroHorseRoutes;

import EndRetroButton from "../components/end-retro-button";
import RetroSection from "../components/retro-section/retro-section";

const StartStopContinuePage = () => {
  return (
    <>
      <h1>Team Name</h1>
      {/* map of 5 interactive sections:
      - Start
      - Stop
      - Continue
      - Shout Outs
      - Temp Check */}

      {/* separate component for pulling in previous actions, or could we use same reusable RetroSection but disable button if is previous_actions?  */}
      <RetroSection title="Start" />
      <RetroSection title="Stop" />
      <RetroSection title="Continue" />
      <RetroSection title="Shout Outs" />
      <RetroSection title="Temp Checks" />
      <EndRetroButton />
    </>
  );
};

export default StartStopContinuePage;

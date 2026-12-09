import EndRetroButton from "../components/end-retro-button";

const StartStopContinuePage = () => {
  return (
    <>
      <h1>Team Name</h1>
      {/* map of 6 interactive sections:
      - Start
      - Stop
      - Continue
      - Shout Outs
      - Temp Check
      - Actions to take away */}

      {/* separate component for pulling in previous actions, or could we use same reusable RetroSection but disable button if is previous_actions?  */}
      <EndRetroButton />
    </>
  );
};

export default StartStopContinuePage;

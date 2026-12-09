import EndRetroButton from "../components/end-retro-button";
import InteractiveOnlyRetroSection from "../components/interactive-only-retro-section/interactive-only-retro-section";
import RetroSection from "../components/retro-section/retro-section";
import styles from "./pages.module.css";

const StartStopContinuePage = () => {
  return (
    <div>
      <h1>Team Name</h1>
      {/* 4 interactive sections:
      - Start
      - Stop
      - Continue
      - Shout Outs */}
      <div className={styles.pageContainer}>
        <div className={styles.retroSectionsContainer}>
          {/* separate component for pulling in previous actions, or could we use same reusable RetroSection but disable button if is previous_actions?  */}
          <RetroSection title="Start" tickets={[]} />
          <RetroSection title="Stop" tickets={[]} />
          <RetroSection title="Continue" tickets={[]} />
          <RetroSection title="Shout Outs" tickets={[]} />
        </div>

        <div className={styles.interactiveOnlyRetroSectionsContainer}>
          <InteractiveOnlyRetroSection
            title={"Previous Actions"}
            tickets={[]}
            addTicketButtonCopy={"Add action"}
            inputType={"text"}
            inputPlaceholder={"Add a previous action"}
          />
          <InteractiveOnlyRetroSection
            title={"Temp Check"}
            tickets={[]}
            addTicketButtonCopy={"Add temp check"}
            inputType={"number"}
            inputPlaceholder={"Add your temp check"}
          />
          <InteractiveOnlyRetroSection
            title={"Actions to Take Away"}
            tickets={[]}
            addTicketButtonCopy={"Add action"}
            inputType={"text"}
            inputPlaceholder={"Add a future action"}
          />
        </div>
      </div>
      <EndRetroButton />
    </div>
  );
};

export default StartStopContinuePage;

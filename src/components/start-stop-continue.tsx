import EndRetroButton from "../components/end-retro-button";
import InteractiveOnlyRetroSection, {
  type Ticket,
} from "../components/interactive-only-retro-section/interactive-only-retro-section";
import RetroSection from "../components/retro-section/retro-section";
import styles from "../pages/pages.module.css";

const StartStopContinue = ({ tickets }: { tickets: Ticket[] }) => {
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
          <RetroSection
            title="Start"
            tickets={tickets.filter((t) => t.category === "start")}
          />
          <RetroSection
            title="Stop"
            tickets={tickets.filter((t) => t.category === "stop")}
          />
          <RetroSection
            title="Continue"
            tickets={tickets.filter((t) => t.category === "continue")}
          />
          <RetroSection
            title="Shout Outs"
            tickets={tickets.filter((t) => t.category === "shout-outs")}
          />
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

export default StartStopContinue;

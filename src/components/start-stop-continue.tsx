import EndRetroButton from "../components/end-retro-button";
import InteractiveOnlyRetroSection, {
  type Ticket,
} from "../components/interactive-only-retro-section/interactive-only-retro-section";
import RetroSection from "../components/retro-section/retro-section";
import styles from "../pages/pages.module.css";
import {
  getRetroThemeStyles,
  RetroTheme,
} from "../themes/retro-theme";

interface StartStopContinueProps {
  tickets: Ticket[];
  theme?: RetroTheme;
}

const StartStopContinue = ({
  tickets,
  theme = RetroTheme.Christmas,
}: StartStopContinueProps) => {
  const themeStyles = getRetroThemeStyles(theme);

  return (
    <div style={{ color: themeStyles.section.textColour }}>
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
            sectionColour={themeStyles.section.sectionBackground}
            sectionBorderColour={themeStyles.section.sectionBorder}
            ticketColours={themeStyles.section.ticketColours}
            ticketBorderColour={themeStyles.section.ticketBorder}
            ticketBorderRadius={themeStyles.section.ticketBorderRadius}
            textColour={themeStyles.section.textColour}
          />
          <RetroSection
            title="Stop"
            tickets={tickets.filter((t) => t.category === "stop")}
            sectionColour={themeStyles.section.sectionBackground}
            sectionBorderColour={themeStyles.section.sectionBorder}
            ticketColours={themeStyles.section.ticketColours}
            ticketBorderColour={themeStyles.section.ticketBorder}
            ticketBorderRadius={themeStyles.section.ticketBorderRadius}
            textColour={themeStyles.section.textColour}
          />
          <RetroSection
            title="Continue"
            tickets={tickets.filter((t) => t.category === "continue")}
            sectionColour={themeStyles.section.sectionBackground}
            sectionBorderColour={themeStyles.section.sectionBorder}
            ticketColours={themeStyles.section.ticketColours}
            ticketBorderColour={themeStyles.section.ticketBorder}
            ticketBorderRadius={themeStyles.section.ticketBorderRadius}
            textColour={themeStyles.section.textColour}
          />
          <RetroSection
            title="Shout Outs"
            tickets={tickets.filter((t) => t.category === "shout-outs")}
            sectionColour={themeStyles.section.sectionBackground}
            sectionBorderColour={themeStyles.section.sectionBorder}
            ticketColours={themeStyles.section.ticketColours}
            ticketBorderColour={themeStyles.section.ticketBorder}
            ticketBorderRadius={themeStyles.section.ticketBorderRadius}
            textColour={themeStyles.section.textColour}
          />
        </div>

        <div className={styles.interactiveOnlyRetroSectionsContainer}>
          <InteractiveOnlyRetroSection
            title={"Previous Actions"}
            tickets={[]}
            addTicketButtonCopy={"Add action"}
            inputType={"text"}
            inputPlaceholder={"Add a previous action"}
            sectionColour={themeStyles.interactiveSection.sectionBackground}
            sectionBorderColour={themeStyles.interactiveSection.sectionBorder}
            ticketColours={themeStyles.interactiveSection.ticketColours}
            ticketBorderColour={themeStyles.interactiveSection.ticketBorder}
            ticketBorderRadius={themeStyles.interactiveSection.ticketBorderRadius}
            textColour={themeStyles.interactiveSection.textColour}
          />
          <InteractiveOnlyRetroSection
            title={"Temp Check"}
            tickets={[]}
            addTicketButtonCopy={"Add temp check"}
            inputType={"number"}
            inputPlaceholder={"Add your temp check"}
            sectionColour={themeStyles.interactiveSection.sectionBackground}
            sectionBorderColour={themeStyles.interactiveSection.sectionBorder}
            ticketColours={themeStyles.interactiveSection.ticketColours}
            ticketBorderColour={themeStyles.interactiveSection.ticketBorder}
            ticketBorderRadius={themeStyles.interactiveSection.ticketBorderRadius}
            textColour={themeStyles.interactiveSection.textColour}
          />
          <InteractiveOnlyRetroSection
            title={"Actions to Take Away"}
            tickets={[]}
            addTicketButtonCopy={"Add action"}
            inputType={"text"}
            inputPlaceholder={"Add a future action"}
            sectionColour={themeStyles.interactiveSection.sectionBackground}
            sectionBorderColour={themeStyles.interactiveSection.sectionBorder}
            ticketColours={themeStyles.interactiveSection.ticketColours}
            ticketBorderColour={themeStyles.interactiveSection.ticketBorder}
            ticketBorderRadius={themeStyles.interactiveSection.ticketBorderRadius}
            textColour={themeStyles.interactiveSection.textColour}
          />
        </div>
      </div>
      <EndRetroButton />
    </div>
  );
};

export default StartStopContinue;

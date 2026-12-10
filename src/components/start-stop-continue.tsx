import EndRetroButton from "../components/end-retro-button";
import InteractiveOnlyRetroSection, {
  type Ticket,
} from "../components/interactive-only-retro-section/interactive-only-retro-section";
import RetroSection from "../components/retro-section/retro-section";
import styles from "../pages/pages.module.css";
import { getRetroThemeStyles, RetroTheme } from "../themes/retro-theme";

interface StartStopContinueProps {
  tickets: Ticket[];
  actions?: Ticket[];
  theme?: RetroTheme;
  onAddTicket?: (category: string, text: string) => Promise<void>;
  onAddAction?: (category: string, text: string) => Promise<void>;
  onEndRetro?: () => Promise<void>;
}

const StartStopContinue = ({
  tickets,
  actions = [],
  theme = RetroTheme.Christmas,
  onAddTicket,
  onAddAction,
  onEndRetro,
}: StartStopContinueProps) => {
  const themeStyles = getRetroThemeStyles(theme);

  return (
    <div style={{ color: themeStyles.section.textColour }}>
      <h1>RetroHorse</h1>
      <div className={styles.pageContainer}>
        <div className={styles.retroSectionsContainer}>
          <RetroSection
            title="Start"
            tickets={tickets.filter((t) => t.category === "start")}
            sectionColour={themeStyles.section.sectionBackground}
            sectionBorderColour={themeStyles.section.sectionBorder}
            ticketColours={themeStyles.section.ticketColours}
            ticketBorderColour={themeStyles.section.ticketBorder}
            ticketBorderRadius={themeStyles.section.ticketBorderRadius}
            textColour={themeStyles.section.textColour}
            onAddTicket={
              onAddTicket
                ? (copy) => onAddTicket("start", copy)
                : undefined
            }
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
            onAddTicket={
              onAddTicket
                ? (copy) => onAddTicket("stop", copy)
                : undefined
            }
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
            onAddTicket={
              onAddTicket
                ? (copy) => onAddTicket("continue", copy)
                : undefined
            }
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
            onAddTicket={
              onAddTicket
                ? (copy) => onAddTicket("shout-outs", copy)
                : undefined
            }
          />
        </div>

        <div className={styles.interactiveOnlyRetroSectionsContainer}>
          <InteractiveOnlyRetroSection
            title={"Previous Actions"}
            tickets={actions.filter(
              (action) => action.category === "previous-actions",
            )}
            addTicketButtonCopy={"Add action"}
            inputType={"text"}
            inputPlaceholder={"Add a previous action"}
            sectionColour={themeStyles.interactiveSection.sectionBackground}
            sectionBorderColour={themeStyles.interactiveSection.sectionBorder}
            ticketColours={themeStyles.interactiveSection.ticketColours}
            ticketBorderColour={themeStyles.interactiveSection.ticketBorder}
            ticketBorderRadius={
              themeStyles.interactiveSection.ticketBorderRadius
            }
            textColour={themeStyles.interactiveSection.textColour}
            onAddTicket={
              onAddAction
                ? (copy) => onAddAction("previous-actions", copy)
                : undefined
            }
          />
          <InteractiveOnlyRetroSection
            title={"Temp Check"}
            tickets={actions.filter(
              (action) => action.category === "temp-check",
            )}
            addTicketButtonCopy={"Add temp check"}
            inputType={"number"}
            inputPlaceholder={"Add your temp check"}
            sectionColour={themeStyles.interactiveSection.sectionBackground}
            sectionBorderColour={themeStyles.interactiveSection.sectionBorder}
            ticketColours={themeStyles.interactiveSection.ticketColours}
            ticketBorderColour={themeStyles.interactiveSection.ticketBorder}
            ticketBorderRadius={
              themeStyles.interactiveSection.ticketBorderRadius
            }
            textColour={themeStyles.interactiveSection.textColour}
            onAddTicket={
              onAddAction
                ? (copy) => onAddAction("temp-check", copy)
                : undefined
            }
          />
          <InteractiveOnlyRetroSection
            title={"Actions to Take Away"}
            tickets={actions.filter(
              (action) => action.category === "actions-to-take-away",
            )}
            addTicketButtonCopy={"Add action"}
            inputType={"text"}
            inputPlaceholder={"Add a future action"}
            sectionColour={themeStyles.interactiveSection.sectionBackground}
            sectionBorderColour={themeStyles.interactiveSection.sectionBorder}
            ticketColours={themeStyles.interactiveSection.ticketColours}
            ticketBorderColour={themeStyles.interactiveSection.ticketBorder}
            ticketBorderRadius={
              themeStyles.interactiveSection.ticketBorderRadius
            }
            textColour={themeStyles.interactiveSection.textColour}
            onAddTicket={
              onAddAction
                ? (copy) => onAddAction("actions-to-take-away", copy)
                : undefined
            }
          />
        </div>
      </div>
      <EndRetroButton onEndRetro={onEndRetro} />
    </div>
  );
};

export default StartStopContinue;

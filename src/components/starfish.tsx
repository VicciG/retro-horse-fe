import EndRetroButton from "../components/end-retro-button";
import InteractiveOnlyRetroSection, {
  type Ticket,
} from "../components/interactive-only-retro-section/interactive-only-retro-section";
import RetroSection from "../components/retro-section/retro-section";
import styles from "../pages/pages.module.css";
import { getRetroThemeStyles, RetroTheme } from "../themes/retro-theme";

interface StarfishProps {
  tickets: Ticket[];
  actions?: Ticket[];
  theme?: RetroTheme;
  onAddTicket?: (category: string, text: string) => Promise<void>;
  onAddAction?: (category: string, text: string) => Promise<void>;
  onEndRetro?: () => Promise<void>;
}

const Starfish = ({
  tickets,
  actions = [],
  theme = RetroTheme.Autotrader,
  onAddTicket,
  onAddAction,
  onEndRetro,
}: StarfishProps) => {
  const themeStyles = getRetroThemeStyles(theme);

  return (
    <div style={{ color: themeStyles.section.textColour }}>
      <h1>RetroHorse</h1>
      <div className={styles.pageContainer}>
        <div className={styles.starfishRetroSectionsContainer}>
          <RetroSection
            title="More Of"
            tickets={tickets.filter((t) => t.category === "more-of")}
            sectionColour={themeStyles.section.sectionBackground}
            sectionBorderColour={themeStyles.section.sectionBorder}
            ticketColours={themeStyles.section.ticketColours}
            ticketBorderColour={themeStyles.section.ticketBorder}
            ticketBorderRadius={themeStyles.section.ticketBorderRadius}
            textColour={themeStyles.section.textColour}
            onAddTicket={
              onAddTicket
                ? (copy) => onAddTicket("more-of", copy)
                : undefined
            }
          />
          <RetroSection
            title="Keep Doing"
            tickets={tickets.filter((t) => t.category === "keep-doing")}
            sectionColour={themeStyles.section.sectionBackground}
            sectionBorderColour={themeStyles.section.sectionBorder}
            ticketColours={themeStyles.section.ticketColours}
            ticketBorderColour={themeStyles.section.ticketBorder}
            ticketBorderRadius={themeStyles.section.ticketBorderRadius}
            textColour={themeStyles.section.textColour}
            onAddTicket={
              onAddTicket
                ? (copy) => onAddTicket("keep-doing", copy)
                : undefined
            }
          />
          <RetroSection
            title="Start Doing"
            tickets={tickets.filter((t) => t.category === "start-doing")}
            sectionColour={themeStyles.section.sectionBackground}
            sectionBorderColour={themeStyles.section.sectionBorder}
            ticketColours={themeStyles.section.ticketColours}
            ticketBorderColour={themeStyles.section.ticketBorder}
            ticketBorderRadius={themeStyles.section.ticketBorderRadius}
            textColour={themeStyles.section.textColour}
            onAddTicket={
              onAddTicket
                ? (copy) => onAddTicket("start-doing", copy)
                : undefined
            }
          />
          <RetroSection
            title="Stop Doing"
            tickets={tickets.filter((t) => t.category === "stop-doing")}
            sectionColour={themeStyles.section.sectionBackground}
            sectionBorderColour={themeStyles.section.sectionBorder}
            ticketColours={themeStyles.section.ticketColours}
            ticketBorderColour={themeStyles.section.ticketBorder}
            ticketBorderRadius={themeStyles.section.ticketBorderRadius}
            textColour={themeStyles.section.textColour}
            onAddTicket={
              onAddTicket
                ? (copy) => onAddTicket("stop-doing", copy)
                : undefined
            }
          />
          <RetroSection
            title="Less Of"
            tickets={tickets.filter((t) => t.category === "less-of")}
            sectionColour={themeStyles.section.sectionBackground}
            sectionBorderColour={themeStyles.section.sectionBorder}
            ticketColours={themeStyles.section.ticketColours}
            ticketBorderColour={themeStyles.section.ticketBorder}
            ticketBorderRadius={themeStyles.section.ticketBorderRadius}
            textColour={themeStyles.section.textColour}
            onAddTicket={
              onAddTicket
                ? (copy) => onAddTicket("less-of", copy)
                : undefined
            }
          />
        </div>

        {/* <RetroSection
          title="Shout Outs"
          tickets={tickets.filter((t) => t.category === "shout-outs")}
          sectionColour={themeStyles.section.sectionBackground}
          sectionBorderColour={themeStyles.section.sectionBorder}
          ticketColours={themeStyles.section.ticketColours}
          ticketBorderColour={themeStyles.section.ticketBorder}
          ticketBorderRadius={themeStyles.section.ticketBorderRadius}
          textColour={themeStyles.section.textColour}
        /> */}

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

export default Starfish;

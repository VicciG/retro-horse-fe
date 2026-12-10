import EndRetroButton from "../components/end-retro-button";
import InteractiveOnlyRetroSection, {
  type Ticket,
} from "../components/interactive-only-retro-section/interactive-only-retro-section";
import RetroSection from "../components/retro-section/retro-section";
import styles from "../pages/pages.module.css";
import { getRetroThemeStyles, RetroTheme } from "../themes/retro-theme";

interface WhatWentWellProps {
  tickets: Ticket[];
  actions?: Ticket[];
  theme?: RetroTheme;
  onAddTicket?: (category: string, text: string) => Promise<void>;
  onAddAction?: (category: string, text: string) => Promise<void>;
  onEndRetro?: () => Promise<void>;
}

const WhatWentWell = ({
  tickets,
  actions = [],
  theme = RetroTheme.Christmas,
  onAddTicket,
  onAddAction,
  onEndRetro,
}: WhatWentWellProps) => {
  const themeStyles = getRetroThemeStyles(theme);

  return (
    <div style={{ color: themeStyles.section.textColour }}>
      <h1>RetroHorse</h1>
      <div className={styles.pageContainer}>
        <div className={styles.retroSectionsContainer}>
          <RetroSection
            title="What Went Well"
            tickets={tickets.filter((t) => t.category === "went-well")}
            sectionColour={themeStyles.section.sectionBackground}
            sectionBorderColour={themeStyles.section.sectionBorder}
            ticketColours={themeStyles.section.ticketColours}
            ticketBorderColour={themeStyles.section.ticketBorder}
            ticketBorderRadius={themeStyles.section.ticketBorderRadius}
            textColour={themeStyles.section.textColour}
            onAddTicket={
              onAddTicket ? (copy) => onAddTicket("went-well", copy) : undefined
            }
          />
          <RetroSection
            title="What Didn't Go So Well"
            tickets={tickets.filter((t) => t.category === "not-so-well")}
            sectionColour={themeStyles.section.sectionBackground}
            sectionBorderColour={themeStyles.section.sectionBorder}
            ticketColours={themeStyles.section.ticketColours}
            ticketBorderColour={themeStyles.section.ticketBorder}
            ticketBorderRadius={themeStyles.section.ticketBorderRadius}
            textColour={themeStyles.section.textColour}
            onAddTicket={
              onAddTicket
                ? (copy) => onAddTicket("not-so-well", copy)
                : undefined
            }
          />
          <RetroSection
            title="What Were Blockers"
            tickets={tickets.filter((t) => t.category === "blockers")}
            sectionColour={themeStyles.section.sectionBackground}
            sectionBorderColour={themeStyles.section.sectionBorder}
            ticketColours={themeStyles.section.ticketColours}
            ticketBorderColour={themeStyles.section.ticketBorder}
            ticketBorderRadius={themeStyles.section.ticketBorderRadius}
            textColour={themeStyles.section.textColour}
            onAddTicket={
              onAddTicket ? (copy) => onAddTicket("blockers", copy) : undefined
            }
          />
          <RetroSection
            title="What Do We Wish We Had"
            tickets={tickets.filter((t) => t.category === "wished-we-had")}
            sectionColour={themeStyles.section.sectionBackground}
            sectionBorderColour={themeStyles.section.sectionBorder}
            ticketColours={themeStyles.section.ticketColours}
            ticketBorderColour={themeStyles.section.ticketBorder}
            ticketBorderRadius={themeStyles.section.ticketBorderRadius}
            textColour={themeStyles.section.textColour}
            onAddTicket={
              onAddTicket
                ? (copy) => onAddTicket("wished-we-had", copy)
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

export default WhatWentWell;

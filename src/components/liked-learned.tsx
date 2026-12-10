import EndRetroButton from "../components/end-retro-button";
import InteractiveOnlyRetroSection, {
  type Ticket,
} from "../components/interactive-only-retro-section/interactive-only-retro-section";
import RetroSection from "../components/retro-section/retro-section";
import styles from "../pages/pages.module.css";
import { getRetroThemeStyles, RetroTheme } from "../themes/retro-theme";

interface LikedLearnedProps {
  tickets: Ticket[];
  theme?: RetroTheme;
}

const LikedLearned = ({
  tickets,
  theme = RetroTheme.Autotrader,
}: LikedLearnedProps) => {
  const themeStyles = getRetroThemeStyles(theme);

  return (
    <div style={{ color: themeStyles.section.textColour }}>
      <h1>Team Name</h1>
      <div className={styles.pageContainer}>
        <div className={styles.retroSectionsContainer}>
          <RetroSection
            title="Liked"
            tickets={tickets.filter((t) => t.category === "liked")}
            sectionColour={themeStyles.section.sectionBackground}
            sectionBorderColour={themeStyles.section.sectionBorder}
            ticketColours={themeStyles.section.ticketColours}
            ticketBorderColour={themeStyles.section.ticketBorder}
            ticketBorderRadius={themeStyles.section.ticketBorderRadius}
            textColour={themeStyles.section.textColour}
          />
          <RetroSection
            title="Learned"
            tickets={tickets.filter((t) => t.category === "learned")}
            sectionColour={themeStyles.section.sectionBackground}
            sectionBorderColour={themeStyles.section.sectionBorder}
            ticketColours={themeStyles.section.ticketColours}
            ticketBorderColour={themeStyles.section.ticketBorder}
            ticketBorderRadius={themeStyles.section.ticketBorderRadius}
            textColour={themeStyles.section.textColour}
          />
          <RetroSection
            title="Lacked"
            tickets={tickets.filter((t) => t.category === "lacked")}
            sectionColour={themeStyles.section.sectionBackground}
            sectionBorderColour={themeStyles.section.sectionBorder}
            ticketColours={themeStyles.section.ticketColours}
            ticketBorderColour={themeStyles.section.ticketBorder}
            ticketBorderRadius={themeStyles.section.ticketBorderRadius}
            textColour={themeStyles.section.textColour}
          />
          <RetroSection
            title="Longed For"
            tickets={tickets.filter((t) => t.category === "longed-for")}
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
            ticketBorderRadius={
              themeStyles.interactiveSection.ticketBorderRadius
            }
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
            ticketBorderRadius={
              themeStyles.interactiveSection.ticketBorderRadius
            }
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
            ticketBorderRadius={
              themeStyles.interactiveSection.ticketBorderRadius
            }
            textColour={themeStyles.interactiveSection.textColour}
          />
        </div>
      </div>
      <EndRetroButton />
    </div>
  );
};

export default LikedLearned;

import { Button } from "@mui/material";
import { useState, type FC } from "react";
import styles from "./interactive-only-retro-section.module.css";

// export interface TicketListProps {
//   tickets: Ticket[];
// }

export interface Ticket {
  category: string;
  copy: string;
}

export interface InteractiveOnlyRetroSectionProps {
  title: string;
  tickets: Ticket[];
  onAddTicket?: (copy: string) => Promise<void>;
  addTicketButtonCopy: string;
  inputType: "text" | "number";
  inputPlaceholder: string;
  sectionColour?: string;
  sectionBorderColour?: string;
  ticketColour?: string;
  ticketColours?: string[];
  ticketBorderColour?: string;
  ticketBorderRadius?: string;
  textColour?: string;
}

const InteractiveOnlyRetroSection: FC<InteractiveOnlyRetroSectionProps> = ({
  title,
  tickets,
  onAddTicket,
  addTicketButtonCopy,
  inputType,
  inputPlaceholder,
  sectionColour = "#FF7F50",
  sectionBorderColour = "#CD5B45",
  ticketColour = "#FAFA33",
  ticketColours,
  ticketBorderColour = "#E1AD01",
  ticketBorderRadius = "0",
  textColour = "inherit",
}) => {
  const [ticket, setTicket] = useState("");
  const [ticketList, setTicketList] = useState<Ticket[]>(tickets);
  const [showForm, setShowForm] = useState(false);
  const [addError, setAddError] = useState<string | null>(null);

  const handleAddTicket = (event: React.ChangeEvent<HTMLInputElement>) => {
    setTicket(event.target.value);
  };

  const handleClick = async () => {
    const trimmedTicket = ticket.trim();
    if (!trimmedTicket) {
      return;
    }

    try {
      if (onAddTicket) {
        await onAddTicket(trimmedTicket);
      } else {
        setTicketList((currentTickets) => [
          ...currentTickets,
          { category: "category", copy: trimmedTicket },
        ]);
      }

      setTicket("");
      setShowForm(false);
      setAddError(null);
    } catch (requestError: unknown) {
      setAddError(
        requestError instanceof Error
          ? requestError.message
          : "The item could not be added",
      );
    }
  };

  const visibleTickets = onAddTicket ? tickets : ticketList;

  return (
    <div
      className={styles.interactiveOnlyRetroSectionContainer}
      style={{
        backgroundColor: sectionColour,
        backgroundImage:
          "linear-gradient(145deg, rgba(255, 255, 255, 0.28), rgba(0, 0, 0, 0.18))",
        borderColor: sectionBorderColour,
        color: textColour,
      }}
    >
      <h3>{title}</h3>

      <div className={styles.addTicketContainer}>
        <Button onClick={() => setShowForm(true)} sx={{ color: textColour }}>
          {addTicketButtonCopy}
        </Button>
        {showForm && (
          <div>
            <input
              type={inputType}
              placeholder={inputPlaceholder}
              name="ticket"
              onChange={handleAddTicket}
            />

            <Button onClick={handleClick} sx={{ color: textColour }}>
              Add to board
            </Button>
            {addError && <p role="alert">{addError}</p>}
          </div>
        )}
      </div>

      <div className={styles.ticketGrid}>
        {visibleTickets.map((currentTicket, index) => (
          <div
            className={styles.ticket}
            style={{
              backgroundColor:
                ticketColours?.[index % ticketColours.length] ?? ticketColour,
              backgroundImage:
                "linear-gradient(145deg, rgba(255, 255, 255, 0.3), rgba(0, 0, 0, 0.16))",
              borderColor: ticketBorderColour,
              borderRadius: ticketBorderRadius,
              color: textColour,
            }}
            key={index}
          >
            <p>{currentTicket.copy}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InteractiveOnlyRetroSection;

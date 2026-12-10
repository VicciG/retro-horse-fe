import { Button } from "@mui/material";
import { useState, type FC } from "react";
import styles from "./retro-section.module.css";

// export interface TicketListProps {
//   tickets: Ticket[];
// }

export interface Ticket {
  copy: string;
  section?: string;
}

export interface RetroSectionProps {
  title: string;
  tickets: Ticket[];
  sectionColour?: string;
  sectionBorderColour?: string;
  ticketColour?: string;
  ticketColours?: string[];
  ticketBorderColour?: string;
  ticketBorderRadius?: string;
  textColour?: string;
}

const RetroSection: FC<RetroSectionProps> = ({
  title,
  tickets,
  sectionColour = "#9ACD32",
  sectionBorderColour = "#228B22",
  ticketColour = "#FAFA33",
  ticketColours,
  ticketBorderColour = "#E1AD01",
  ticketBorderRadius = "0",
  textColour = "inherit",
}) => {
  const [ticket, setTicket] = useState("");
  const [ticketList, setTicketList] = useState(tickets);
  const [showForm, setShowForm] = useState(false);

  const handleAddTicket = (event: React.ChangeEvent<HTMLInputElement>) => {
    setTicket(event.target.value);
  };

  const handleClick = () => {
    if (!ticket.trim()) {
      return;
    }
    setTicketList((currentTickets) => [...currentTickets, { copy: ticket }]);

    setTicket("");
    setShowForm(false);
  };

  return (
    <div
      className={styles.retroSectionContainer}
      style={{
        backgroundColor: sectionColour,
        borderColor: sectionBorderColour,
        color: textColour,
      }}
    >
      <h4>{title}</h4>

      <div className={styles.addTicketContainer}>
        <Button
          onClick={() => setShowForm(true)}
          sx={{ color: textColour }}
        >
          Add ticket
        </Button>
        {showForm && (
          <div className={styles.ticketGrid}>
            <input
              type="text"
              placeholder="Add ticket to retro"
              name="ticket"
              onChange={handleAddTicket}
            />

            <Button onClick={handleClick} sx={{ color: textColour }}>
              Add to board
            </Button>
          </div>
        )}
      </div>

      <div>
        {ticketList.map((currentTicket, index) => (
          <div
            className={styles.ticket}
            style={{
              backgroundColor:
                ticketColours?.[index % ticketColours.length] ?? ticketColour,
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

export default RetroSection;

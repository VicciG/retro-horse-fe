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
  ticketBorderColour?: string;
}

const RetroSection: FC<RetroSectionProps> = ({
  title,
  tickets,
  sectionColour = "#9ACD32",
  sectionBorderColour = "#228B22",
  ticketColour = "#FAFA33",
  ticketBorderColour = "#E1AD01",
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
      }}
    >
      <h4>{title}</h4>

      <div className={styles.addTicketContainer}>
        <Button onClick={() => setShowForm(true)}>Add ticket</Button>
        {showForm && (
          <div>
            <input
              type="text"
              placeholder="Add ticket to retro"
              name="ticket"
              onChange={handleAddTicket}
            />

            <Button onClick={handleClick}>Add to board</Button>
          </div>
        )}
      </div>

      <div>
        {ticketList.map((currentTicket, index) => (
          <div
            className={styles.ticket}
            style={{
              backgroundColor: ticketColour,
              borderColor: ticketBorderColour,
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

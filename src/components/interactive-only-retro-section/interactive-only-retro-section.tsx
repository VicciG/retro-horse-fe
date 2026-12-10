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
  addTicketButtonCopy: string;
  inputType: "text" | "number";
  inputPlaceholder: string;
  sectionColour?: string;
  sectionBorderColour?: string;
  ticketColour?: string;
  ticketBorderColour?: string;
}

const InteractiveOnlyRetroSection: FC<InteractiveOnlyRetroSectionProps> = ({
  title,
  addTicketButtonCopy,
  inputType,
  inputPlaceholder,
  sectionColour = "#FF7F50",
  sectionBorderColour = "#CD5B45",
  ticketColour = "#FAFA33",
  ticketBorderColour = "#E1AD01",
}) => {
  const [ticket, setTicket] = useState("");
  const [ticketList, setTicketList] = useState<Ticket[]>([]);
  const [showForm, setShowForm] = useState(false);

  const handleAddTicket = (event: React.ChangeEvent<HTMLInputElement>) => {
    setTicket(event.target.value);
  };

  const handleClick = () => {
    if (!ticket.trim()) {
      return;
    }
    setTicketList((currentTickets) => [
      ...currentTickets,
      { category: "category", copy: ticket },
    ]);

    setTicket("");
    setShowForm(false);
  };

  return (
    <div
      className={styles.interactiveOnlyRetroSectionContainer}
      style={{
        backgroundColor: sectionColour,
        borderColor: sectionBorderColour,
      }}
    >
      <h3>{title}</h3>

      <div className={styles.addTicketContainer}>
        <Button onClick={() => setShowForm(true)}>{addTicketButtonCopy}</Button>
        {showForm && (
          <div>
            <input
              type={inputType}
              placeholder={inputPlaceholder}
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

export default InteractiveOnlyRetroSection;

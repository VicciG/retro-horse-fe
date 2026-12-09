export interface TicketListProps {
  tickets: Ticket[];
}

export interface Ticket {
  copy: string;
}

import { useState } from "react";
import EndRetroButton from "../components/end-retro-button";
import { Button } from "@mui/material";

const StartStopContinuePage = () => {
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
    setTicketList((currentTickets) => [...currentTickets, { copy: ticket }]);

    setTicket("");
    setShowForm(false);
  };

  return (
    <>
      <h1>Team Name</h1>
      <div>
        <h4>Start</h4>
        <Button onClick={() => setShowForm(true)}>Add ticket</Button>

        {showForm && (
          <div className="form">
            <input
              type="text"
              placeholder="Add ticket to retro"
              name="ticket"
              onChange={handleAddTicket}
            />

            <Button onClick={handleClick}>Add ticket</Button>
          </div>
        )}

        <div className="results">
          {ticketList.map((currentTicket, index) => (
            <div key={index}>
              <p>{currentTicket.copy}</p>
            </div>
          ))}
        </div>

        <EndRetroButton />
      </div>
    </>
  );
};

export default StartStopContinuePage;

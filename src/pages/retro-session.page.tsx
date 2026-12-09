import { Alert, Button, CircularProgress } from "@mui/material";
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import {
  getCounter,
  getRetroSession,
  incrementCounter,
  type RetroSessionData,
} from "../lib/retro-api";

const RetroSessionPage = () => {
  const { retroId } = useParams();
  const [session, setSession] = useState<RetroSessionData | null>(null);
  const [counter, setCounter] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!retroId) {
      return;
    }

    let cancelled = false;

    const loadSession = async () => {
      try {
        const [data, currentCounter] = await Promise.all([
          getRetroSession(retroId),
          getCounter(retroId),
        ]);
        if (!cancelled) {
          setSession(data);
          setCounter(currentCounter);
        }
      } catch (requestError: unknown) {
        if (!cancelled) {
          setError(
            requestError instanceof Error
              ? requestError.message
              : "The retro could not be loaded",
          );
        }
      }
    };

    void loadSession();

    return () => {
      cancelled = true;
    };
  }, [retroId]);

  useEffect(() => {
    if (!retroId) {
      return;
    }

    let cancelled = false;
    const interval = window.setInterval(() => {
      getCounter(retroId)
        .then((currentCounter) => {
          if (!cancelled) {
            setCounter(currentCounter);
          }
        })
        .catch((requestError: unknown) => {
          if (!cancelled) {
            setError(
              requestError instanceof Error
                ? requestError.message
                : "The counter could not be loaded",
            );
          }
        });
    }, 1000);

    return () => {
      cancelled = true;
      window.clearInterval(interval);
    };
  }, [retroId]);

  const handleIncrement = async () => {
    if (!retroId) {
      return;
    }

    try {
      setCounter(await incrementCounter(retroId));
    } catch (requestError: unknown) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "The counter could not be updated",
      );
    }
  };

  if (!retroId) {
    return <Alert severity="error">The retro ID is missing from the URL</Alert>;
  }

  if (error) {
    return <Alert severity="error">{error}</Alert>;
  }

  if (!session) {
    return <CircularProgress aria-label="Loading retro" />;
  }

  return (
    <main>
      <h1>{session.retro.style}</h1>
      <p>
        {session.retro.theme} retro for {session.retro.date}
      </p>
      <section>
        <h2>Shared counter</h2>
        <p>{counter ?? "Loading..."}</p>
        <Button onClick={() => void handleIncrement()}>Increment</Button>
      </section>
      <section>
        <h2>Cards</h2>
        {session.cards.length === 0 ? (
          <p>No cards were submitted.</p>
        ) : (
          session.cards.map((card, index) => (
            <article key={`${card.category}-${index}`}>
              <h3>{card.category}</h3>
              <p>{card.text}</p>
            </article>
          ))
        )}
      </section>
    </main>
  );
};

export default RetroSessionPage;

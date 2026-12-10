import { Alert, CircularProgress } from "@mui/material";
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { getRetroSession, type RetroSessionData } from "../lib/retro-api";
import { retroConfig, themeConfig } from "../retro-config";

const RetroSessionPage = () => {
  const { retroId } = useParams();
  const [session, setSession] = useState<RetroSessionData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!retroId) {
      return;
    }

    let cancelled = false;

    const loadSession = async () => {
      try {
        const data = await getRetroSession(retroId);
        if (!cancelled) {
          setSession(data);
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

  if (!retroId) {
    return <Alert severity="error">The retro ID is missing from the URL</Alert>;
  }

  if (error) {
    return <Alert severity="error">{error}</Alert>;
  }

  if (!session) {
    return <CircularProgress aria-label="Loading retro" />;
  }
  console.log({ session });

  const RetroComponent = retroConfig.find(
    (config) => config.id === session.retro.style,
  )?.view;
  const tickets = session.cards.map((card) => {
    return { category: card.category, copy: card.text };
  });
  const theme = themeConfig.find((c) => c.theme === session.retro.theme)?.theme;
  return (
    <main>
      {RetroComponent && <RetroComponent tickets={tickets} theme={theme} />}
    </main>
  );
};

export default RetroSessionPage;

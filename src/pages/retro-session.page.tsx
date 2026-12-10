import { Alert, CircularProgress } from "@mui/material";
import { useCallback, useEffect, useState } from "react";
import { useParams } from "react-router";
import {
  addRetroAction,
  addRetroCard,
  exportRetro,
  getRetroSession,
  type RetroSessionData,
} from "../lib/retro-api";
import { retroConfig, themeConfig } from "../retro-config";

const RetroSessionPage = () => {
  const { retroId } = useParams();
  const [session, setSession] = useState<RetroSessionData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadSession = useCallback(async () => {
    if (!retroId) {
      return;
    }

    try {
      const data = await getRetroSession(retroId);
      setSession(data);
      setError(null);
    } catch (requestError: unknown) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "The retro could not be loaded",
      );
    }
  }, [retroId]);

  useEffect(() => {
    if (!retroId) {
      return;
    }

    const initialLoadId = window.setTimeout(() => {
      void loadSession();
    }, 0);
    const intervalId = window.setInterval(() => {
      void loadSession();
    }, 1000);

    return () => {
      window.clearTimeout(initialLoadId);
      window.clearInterval(intervalId);
    };
  }, [loadSession, retroId]);

  const handleAddAction = useCallback(
    async (category: string, text: string) => {
      if (!retroId) {
        throw new Error("The retro ID is missing from the URL");
      }

      await addRetroAction(retroId, {
        category,
        text,
        completed: false,
      });
      await loadSession();
    },
    [loadSession, retroId],
  );

  const handleAddTicket = useCallback(
    async (category: string, text: string) => {
      if (!retroId) {
        throw new Error("The retro ID is missing from the URL");
      }

      await addRetroCard(retroId, {
        category,
        text,
        submittedBy: "retro-session",
        anonymous: true,
      });
      await loadSession();
    },
    [loadSession, retroId],
  );

  const handleEndRetro = useCallback(async () => {
    if (!retroId) {
      throw new Error("The retro ID is missing from the URL");
    }

    await exportRetro(retroId);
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
  const actions = session.actions.map((action) => {
    return { category: action.category, copy: action.text };
  });
  const theme = themeConfig.find((c) => c.theme === session.retro.theme)?.theme;
  return (
    <main>
      {RetroComponent && (
        <RetroComponent
          tickets={tickets}
          actions={actions}
          theme={theme}
          onAddAction={handleAddAction}
          onAddTicket={handleAddTicket}
          onEndRetro={handleEndRetro}
        />
      )}
    </main>
  );
};

export default RetroSessionPage;

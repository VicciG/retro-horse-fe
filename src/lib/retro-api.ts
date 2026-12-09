export interface RetroCard {
  category: string;
  text: string;
}

export interface RetroSessionData {
  retro: {
    id: string;
    date: string;
    theme: string;
    style: string;
  };
  cards: RetroCard[];
  actions: {
    text: string;
    completed: boolean;
  }[];
}

const apiBaseUrl = import.meta.env.VITE_RETRO_API_BASE_URL ?? "http://localhost:3000";
const apiToken = import.meta.env.VITE_RETRO_API_TOKEN;

const getRetroSession = async (retroId: string): Promise<RetroSessionData> => {
  if (!apiToken) {
    throw new Error("VITE_RETRO_API_TOKEN is not configured");
  }

  const response = await fetch(
    new URL(`/retros/${encodeURIComponent(retroId)}/export`, apiBaseUrl),
    {
      headers: {
        accept: "application/json",
        authorization: `Bearer ${apiToken}`,
      },
    },
  );

  if (!response.ok) {
    throw new Error(`Retro API request failed with status ${response.status}`);
  }

  return response.json() as Promise<RetroSessionData>;
};

export { getRetroSession };

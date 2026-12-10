export interface RetroCard {
  category: string;
  text: string;
}

export interface AddRetroCardInput {
  category: string;
  text: string;
  submittedBy: string;
  anonymous: boolean;
}

export interface RetroAction {
  category: string;
  text: string;
  completed: boolean;
}

export interface AddRetroActionInput {
  category: string;
  text: string;
  completed: boolean;
}

export interface RetroSessionData {
  retro: {
    id: string;
    date: string;
    theme: string;
    style: string;
  };
  cards: RetroCard[];
  actions: RetroAction[];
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

const addRetroCard = async (
  retroId: string,
  input: AddRetroCardInput,
): Promise<void> => {
  if (!apiToken) {
    throw new Error("VITE_RETRO_API_TOKEN is not configured");
  }

  const response = await fetch(
    new URL(
      `/retros/${encodeURIComponent(retroId)}/cards`,
      apiBaseUrl,
    ),
    {
      method: "POST",
      headers: {
        accept: "application/json",
        authorization: `Bearer ${apiToken}`,
        "content-type": "application/json",
      },
      body: JSON.stringify(input),
    },
  );

  if (!response.ok) {
    throw new Error(`Retro API request failed with status ${response.status}`);
  }
};

const addRetroAction = async (
  retroId: string,
  input: AddRetroActionInput,
): Promise<void> => {
  if (!apiToken) {
    throw new Error("VITE_RETRO_API_TOKEN is not configured");
  }

  const response = await fetch(
    new URL(
      `/retros/${encodeURIComponent(retroId)}/actions`,
      apiBaseUrl,
    ),
    {
      method: "POST",
      headers: {
        accept: "application/json",
        authorization: `Bearer ${apiToken}`,
        "content-type": "application/json",
      },
      body: JSON.stringify(input),
    },
  );

  if (!response.ok) {
    throw new Error(`Retro API request failed with status ${response.status}`);
  }
};

const exportRetro = async (retroId: string): Promise<void> => {
  if (!apiToken) {
    throw new Error("VITE_RETRO_API_TOKEN is not configured");
  }

  const response = await fetch(
    new URL(
      `/retros/${encodeURIComponent(retroId)}/export`,
      apiBaseUrl,
    ),
    {
      method: "POST",
      headers: {
        accept: "application/json",
        authorization: `Bearer ${apiToken}`,
      },
    },
  );

  if (!response.ok) {
    throw new Error(`Retro API request failed with status ${response.status}`);
  }
};

export { addRetroAction, addRetroCard, exportRetro, getRetroSession };

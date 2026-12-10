import { Button } from "@mui/material";
import { useState } from "react";

interface EndRetroButtonProps {
  onEndRetro?: () => Promise<void>;
}

const EndRetroButton = ({ onEndRetro }: EndRetroButtonProps) => {
  const [isEnding, setIsEnding] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleClick = async () => {
    if (!onEndRetro || isEnding) {
      return;
    }

    setIsEnding(true);
    setError(null);

    try {
      await onEndRetro();
    } catch (requestError: unknown) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "The retro could not be exported",
      );
    } finally {
      setIsEnding(false);
    }
  };

  return (
    <>
      <Button onClick={() => void handleClick()} disabled={isEnding}>
        I'm Full
      </Button>
      {error && <p role="alert">{error}</p>}
    </>
  );
};

export default EndRetroButton;

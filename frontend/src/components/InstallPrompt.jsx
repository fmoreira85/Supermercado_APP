import { useEffect, useState } from "react";

export function InstallPrompt() {
  const [installEvent, setInstallEvent] = useState(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    function handleBeforeInstallPrompt(event) {
      event.preventDefault();
      setInstallEvent(event);
    }

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    return () =>
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
  }, []);

  if (!installEvent || dismissed) {
    return null;
  }

  return (
    <div className="install-banner">
      <div>
        <strong>Instale o app</strong>
        <p>Salve o SouJP na tela inicial e acesse as ofertas em um toque.</p>
      </div>
      <div className="install-actions">
        <button
          type="button"
          className="ghost-button"
          onClick={() => setDismissed(true)}
        >
          Agora nao
        </button>
        <button
          type="button"
          className="primary-button"
          onClick={async () => {
            await installEvent.prompt();
            setInstallEvent(null);
          }}
        >
          Instalar
        </button>
      </div>
    </div>
  );
}

import React, { useState, useEffect } from "react";
import "./App.css";
import SettingsModal from "./settings_component";


function App() {

  const [file, setFile] = useState(null);
  const [showSettings, setShowSettings] = useState(false);

  const [isGbtAiUsed, setIsGbtAiUsed]  = useState(false);
  const [isOnlyPricesUsed, setIsOnlyPricesUsed] = useState(false);
  const [isIndividuallyTextUsed, setIsIndividuallyTextUsed] = useState(false);

  const [aiPrompt, setAiPrompt] = useState("");
  const [individuallyText, setIndividuallyText] = useState("");
  const [aiKey, setAiKey] = useState("");

  const handleClose = () => {
  // Modal schließen
  setShowSettings(false);

  // Settings zusammenstellen
  const settings = {
    preiseSchwaerzen: isOnlyPricesUsed,
    individuelleStellenSchwaerzen: isIndividuallyTextUsed,
    chatGptPromptNutzen: isGbtAiUsed,
    gptApiKey: aiKey,
    individuellText: individuallyText,
    aiPrompt: aiPrompt,
  };

  // POST an Flask-Route senden
  fetch("http://localhost:5000/saveUserSettings", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(settings),
  })
    .then((res) => {
      if (!res.ok) throw new Error("Fehler beim Speichern der Settings");
      return res.json();
    })
    .then((data) => {
      console.log("Settings gespeichert:", data);
    })
    .catch((err) => console.error(err));
};


  useEffect(() => {
    fetch("http://localhost:5000/getUserSettings", {
      method: "POST",
    })
      .then((res) => res.json())
      .then((data) => {
        // States aus JSON befüllen
        setIsOnlyPricesUsed(data.preiseSchwaerzen ?? false);
        setIsIndividuallyTextUsed(data.individuelleStellenSchwaerzen ?? false);
        setIsGbtAiUsed(data.chatGptPromptNutzen ?? false);
        setAiKey(data.gptApiKey ?? "");
        setIndividuallyText(data.individuellText ?? "");
        setAiPrompt(data.aiPrompt ?? "");

      })
      .catch((err) => console.error("Fehler beim Laden der Settings:", err));
  }, []);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = () => {
    if (!file) {
      return;
    }
    const formData = new FormData();
    formData.append("file", file);

    fetch("http://localhost:5000/upload", {
    method: "POST",
    body: formData,
  })
    .then((res) => res.blob()) // -> PDF als Blob
    .then((blob) => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = file.name.replace(".pdf", "_blckd.pdf"); // Dateiname
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    })
    .catch((err) => console.error("Prozess fehlgeschlagen:", err));
};

   return (
    <div className="app-container">
        <img
    src={`${process.env.PUBLIC_URL}/logo.png`}
  alt="Logo"
  className="app-logo"
  />
           {/* Settings Icon rechts */}
    <img
      src={`${process.env.PUBLIC_URL}/settings_icon.png`}
      alt="Settings"
      className="settings-icon"
      onClick={() => setShowSettings(true)}
    />
      <h2>PDF Schwärzer</h2>
      <div className="file-input-container" onClick={() => document.querySelector(".choose-file").click()}>
  <span className="file-name">{file ? file.name : "Keine Datei ausgewählt"}</span>
  <input
    className="choose-file"
    type="file"
    accept="application/pdf"
    onChange={handleFileChange}
  />
  <span className="choose-file-btn">Datei auswählen</span>
</div>
      <button className="upload-btn" onClick={handleUpload}>
        Datei Schwärzen
      </button>
         {/* Modal einblenden */}
      {showSettings && <SettingsModal
    onClose={handleClose}
    isOnlyPricesUsed={isOnlyPricesUsed}
    setIsOnlyPricesUsed={setIsOnlyPricesUsed}
    isIndividuallyTextUsed={isIndividuallyTextUsed}
    setIsIndividuallyTextUsed={setIsIndividuallyTextUsed}
    isGbtAiUsed={isGbtAiUsed}
    setIsGbtAiUsed={setIsGbtAiUsed}
    individuallyText={individuallyText}
    setIndividuallyText={setIndividuallyText}
    aiPrompt={aiPrompt}
    setAiPrompt={setAiPrompt}
    aiKey={aiKey}
    setAiKey={setAiKey}
/>}
    </div>
  );
}


export default App;

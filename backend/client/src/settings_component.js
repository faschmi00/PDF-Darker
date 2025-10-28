import React from "react";

export default function SettingsModal({
  onClose,
  isOnlyPricesUsed,
  setIsOnlyPricesUsed,
  isIndividuallyTextUsed,
  setIsIndividuallyTextUsed,
  isGbtAiUsed,
  setIsGbtAiUsed,
  individuallyText,
  setIndividuallyText,
  aiPrompt,
  setAiPrompt,
  aiKey,
  setAiKey
}) {
  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <h3>Einstellungen</h3>

        {/* Preise */}
        <div className="setting-option">
          <input
            type="checkbox"
            id="preise"
            checked={isOnlyPricesUsed}
            onChange={(e) => setIsOnlyPricesUsed(e.target.checked)}
          />
          <label htmlFor="preise">Preise schwärzen</label>
        </div>

        {/* Individuell */}
        <div className="setting-option">
          <input
            type="checkbox"
            id="individuell"
            checked={isIndividuallyTextUsed}
            onChange={(e) => setIsIndividuallyTextUsed(e.target.checked)}
          />
          <label htmlFor="individuell">Individuelle Stellen schwärzen</label>
        </div>

        <textarea
          placeholder="Text oder Stellen eingeben..."
          className="settings-textarea"
          value={individuallyText}
          onChange={(e) => setIndividuallyText(e.target.value)}
        ></textarea>

        {/* ChatGPT Prompt nutzen */}
        <div className="setting-option">
          <input
            type="checkbox"
            id="chatgpt"
            checked={isGbtAiUsed}
            onChange={(e) => setIsGbtAiUsed(e.target.checked)}
          />
          <label htmlFor="chatgpt">ChatGPT Prompt nutzen</label>
        </div>

        {/* GPT-Key Eingabe */}
        <input
          type="text"
          placeholder="GPT API-Key eingeben..."
          className="settings-input"
          value={aiKey}
          onChange={(e) => setAiKey(e.target.value)}
        />

        {/* Prompt Eingabe */}
        <textarea
          placeholder="Prompt hier eingeben..."
          className="settings-textarea"
          value={aiPrompt}
          onChange={(e) => setAiPrompt(e.target.value)}
        ></textarea>

        <div className="btn-row">
           <button className="close-btn" onClick={onClose}>
          Speichern
        </button>
              <button className="reset-btn" onClick={onClose}>
          Speichern
        </button>
        </div>
      </div>
    </div>
  );
}

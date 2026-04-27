// src/utils/voiceSearch.js
export const startVoiceSearch = (setQuery) => {
  const recognition = new window.webkitSpeechRecognition();
  recognition.lang = "en-US";

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    setQuery(transcript);
  };

  recognition.start();
};

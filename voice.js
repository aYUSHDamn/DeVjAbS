function startVoice() {
  const output = document.getElementById('voice-output');
  const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.lang = 'en-IN';
  recognition.start();
  recognition.onresult = (event) => {
    output.textContent = 'You said: ' + event.results[0][0].transcript;
  };
}
import React, { useState } from "react";

export default function App() {
  const [topic, setTopic] = useState("");
  const [result, setResult] = useState("");

  function generate() {
    if (!topic.trim()) {
      setResult("कृपया पहले अपना विषय लिखें।");
      return;
    }
    setResult(
      `आपके विषय "${topic}" के लिए AI Creator Studio में आपका स्वागत है! अपनी स्क्रिप्ट, टाइटल और हैशटैग तैयार करें।`
    );
  }

  return (
    <main style={{ maxWidth: 700, margin: "40px auto", padding: 20, fontFamily: "Arial" }}>
      <h1>AI Creator Studio</h1>
      <p>अपना AI Content बनाने का आसान टूल</p>
      <input
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        placeholder="अपना वीडियो टॉपिक लिखें"
        style={{ padding: 12, width: "90%" }}
      />
      <br /><br />
      <button onClick={generate}>Create Content</button>
      <p>{result}</p>
    </main>
  );
}

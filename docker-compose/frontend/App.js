import React, { useEffect, useState } from 'react';

function App() {
  const [message, setMessage] = useState('Chargement...');

  useEffect(() => {
    fetch('/api')
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch((err) => setMessage('Erreur de connexion à l’API'));
  }, []);

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1>Frontend React</h1>
      <p>Message du backend : <strong>{message}</strong></p>
    </div>
  );
}

export default App;


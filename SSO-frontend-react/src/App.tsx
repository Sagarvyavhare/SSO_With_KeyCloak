import { useEffect, useState, useRef } from 'react';
import keycloak from './keycloak';

function App() {
  const [authenticated, setAuthenticated] = useState(false);
  const initCalled = useRef(false); // <- track whether init was already called

  useEffect(() => {
    if (!initCalled.current) {
      initCalled.current = true;

      keycloak
        .init({ onLoad: 'login-required', pkceMethod: 'S256' })
        .then((auth:any) => {
          setAuthenticated(auth);
          if (auth) {
            console.log('Authenticated ✅');
            console.log('Token:', keycloak.token);
          } else {
            console.warn('Not authenticated');
          }
        })
        .catch((err:any) => {
          console.error('Keycloak init error', err);
        });
    }
  }, []);

  if (!authenticated) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h1>Welcome, {keycloak.tokenParsed?.preferred_username}</h1>
    </div>
  );
}

export default App;

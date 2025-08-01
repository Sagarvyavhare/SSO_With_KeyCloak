import Keycloak from 'keycloak-js';
import { useState } from 'react';
const initKeycloak = async ():[Keycloak,boolean] => {
  const [keycloak, setKeycloak] = useState<Keycloak | null>(null);
  const [authenticated, setAuthenticated] = useState(false);
  const keycloackConfig = {
    url: import.meta.env.VITE_KEYCLOAK_URL as string,
    realm: import.meta.env.VITE_KEYCLOAK_REALM as string,
    clientId: import.meta.env.VITE_KEYCLOAK_CLIENT as string,
  }
  const keycloakInstance: Keycloak = new Keycloak(keycloackConfig)

  keycloakInstance
    .init({
      onLoad: 'check-sso',
    })
    .then((authenticated: boolean) => {
      setAuthenticated(authenticated)
    })
    .catch((error) => {
      console.error('Keycloak initialization failed:', error)
      setAuthenticated(false)
    })
    .finally(() => {
      setKeycloak(keycloakInstance)
      console.log('keycloak', keycloakInstance)
    })
  return [keycloak,authenticated];
}

export default initKeycloak;
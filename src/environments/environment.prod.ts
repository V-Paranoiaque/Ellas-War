export const environment = {
  production: true,
  mobile: 0,
  version: 1,
  resources: [
    'drachma',
    'food',
    'water',
    'wood',
    'iron',
    'stone',
    'marble',
    'grapes',
    'wine',
    'gold',
  ],
  style: {
    default: 'ewnextv3',
    allowed: ['ewnextv2', 'ewnextv3'],
  },
  language: {
    default: 'en',
    allowed: ['en', 'fr'],
  },
  SERVER_DEV: 'https://dev.ellaswar.com',
  facebook: {
    client_id: 173897253017254,
  },
  google: {
    client_id:
      '516434350883-uqounu7irl3u2jl42dph661dsqg0vvnj.apps.googleusercontent.com',
    // iOS OAuth client (native sign-in in the Capacitor iOS app)
    ios_client_id:
      '516434350883-qo9nfv1jnp5jvgqjikcnjdvf9g0piutp.apps.googleusercontent.com',
  },
  discord: 'https://discord.gg/gbhWrPJjfh',
};

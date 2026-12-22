/* LBI Consulting staff hub (hub-chassis 1.6.0, key-gated). Identity, tokens, labels and the one ordered file list.
 * Navigation and own words: data/core.js. From the shared core (core/): core/*, data/shared.js. Generated: data/content.js
 * and data/website.js (tools/hub/build-data.mjs). CRM records are read live from Firestore and never sit in the bundle. */
window.HUB_CONFIG = {
  id: 'lbi',
  title: 'LBI Consulting · Staff hub',
  lang: 'en',
  locale: 'en-GB',
  currency: 'GBP',
  home: '/overview',
  theme: 'auto',
  brand: { name: 'LBI Consulting', sub: 'Staff hub' },
  tokens: { accent: '#3F7A3D', accentSoft: '#e6efe5', bar: '#00242E', onBar: '#E9EEEC', onBarMute: '#B4C3C3', barLine: '#06303b', barCtl: '#06303b', barHover: '#0b3c49' },
  tokensDark: { accent: '#A6CFA3', accentSoft: '#22331f' },
  skin: 'core/skin.css?v=df0cc086a7',
  storage: { prefix: 'lbi-hub' },
  modules: ['tables'],
  gate: { scripts: ['firebase-config.js?v=a77dd504b4', 'chassis/gate-store.js'], keyDoc: 'hubs/lbi/meta/gate', roles: ['admin', 'team'] },
  data: ['data/core.js', 'data/shared.js', 'data/content.js', 'data/website.js', 'data/topicmap.js', 'data/graph.js'],
  dataOptional: [],
  views: ['views.js', 'core/topic-map.js', 'core/graph.js', 'core/teach.js', 'core/crm-store.js', 'core/members.js', 'core/crm.js', 'core/conversations.js', 'core/clients.js'],
  labels: {
    /* the sign-in gate: the only words a signed-out visitor sees, so they live here, not in the bundle */
    gateTitle: 'LBI Consulting · Staff hub',
    gatePrompt: 'Sign in with your work email. We send you a one-time link; open it in this browser and the hub opens.',
    gateEmail: 'Your work email', gateSend: 'Email me a sign-in link', gateSending: 'Sending…',
    gateSent: 'Check your inbox for a sign-in link (look in spam if it does not arrive) and open it in this browser.',
    gateNotListed: 'That address does not have an account.', gateSendFailed: 'The link could not be sent. Try again.',
    gateLinkFailed: 'That sign-in link did not work. It may have expired or been used already. Ask for a new one below.',
    gateNoAccess: 'Signed in as {email}, but this account has no access to the staff hub.',
    gateOpenFailed: 'The hub could not be opened. Reload the page to try again.', gateUnavailable: 'The hub is not available right now.',
    gateSignOut: 'Sign out', gateSignedIn: 'Signed in as {email}', gateConfirmEmail: 'Confirm your email address to finish signing in',
    filter: 'Filter the menu'
  }
};

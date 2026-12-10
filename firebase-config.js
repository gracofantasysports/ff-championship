/* Firebase settings for the hosted card.
 *
 * This file sits next to index.html on the web host. The downloaded
 * single-file card never has it, and never needs it.
 *
 * Paste the config object Firebase gives you when you register a web app
 * (Project settings > General > Your apps > Web app > SDK setup).
 * Leave it as it is and the hosted page behaves exactly like the file:
 * links and emailed files, no database.
 *
 * None of this is secret. A Firebase web config is meant to be public —
 * what protects your data is the security rules, not these values.
 */
window.FFCONFIG = {
  firebase: {
    apiKey: 'AIzaSyA2tn2XtbtP9JQwMsbcDb8iLi1qNVatyKY',
    authDomain: 'graco-ffb-finale.firebaseapp.com',
    projectId: 'graco-ffb-finale',
    appId: '1:862115260960:web:16635fa81c35dc94dcea45'
  }
};

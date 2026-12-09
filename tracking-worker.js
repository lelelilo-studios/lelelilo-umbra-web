// The page's worker: the hand tracking, in a module of its own beside the game's. It is fetched with the build's
// id, as the game is, so that a new build is a new worker. The pictures it is handed stay here.
const build = self.location.search;
import(`./pkg/tracking.js${build}`)
  .then(({ default: start }) => start({ module_or_path: new URL(`./pkg/tracking_bg.wasm${build}`, self.location.href) }))
  .catch(e => self.postMessage({ failed: String(e && e.message || e) }));

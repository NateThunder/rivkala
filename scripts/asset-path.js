// Keep public URLs stable when the source lives in a Next.js route group.
/** @param {string} source */
function publicAssetPath(source) {
  const match = source.match(/^app\/(?:\(pages\)\/)?([^/]+)\/assets\/(.+)$/);
  if (!match) throw new Error("Invalid public asset source: " + source);
  const section = match[1] === "(home)" ? "home" : match[1];
  return "/assets/" + section + "/" + match[2];
}

module.exports = { publicAssetPath };

export const REPOSITORY = 'Racot86/dev-digest-ai-marketplace';
export const MARKETPLACE = 'dev-digest-ai-marketplace';
export const GITHUB_BLOB = `https://github.com/${REPOSITORY}/blob/main`;
export const ADD_COMMAND = `/plugin marketplace add ${REPOSITORY}`;
export const installCommand = (plugin: string) => `/plugin install ${plugin}@${MARKETPLACE}`;

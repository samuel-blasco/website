// Both Next.js bundlers include matching files and track additions in development.
export const entryFiles = require.context("../../content/entries", false, /\.json$/);

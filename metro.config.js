// Learn more https://docs.expo.io/guides/customizing-metro
const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

// Disable package.json exports to fix compatibility issues
config.resolver.unstable_enablePackageExports = false;

module.exports = config;

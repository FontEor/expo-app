const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Add support for Three.js and related packages
config.resolver.sourceExts = [...config.resolver.sourceExts, 'mjs'];

// Handle web-specific modules
config.resolver.resolverMainFields = ['react-native', 'browser', 'main'];

module.exports = config;
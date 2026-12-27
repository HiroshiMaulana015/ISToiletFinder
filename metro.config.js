const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

config.resolver.resolveRequest = (context, moduleName, platform) => {
  const origin = context.originModulePath.replace(/\\/g, '/');

  if (moduleName === 'react-native-maps' && platform === 'web') {
    return {
      type: 'sourceFile',
      filePath: path.resolve(__dirname, 'shims/react-native-maps.web.tsx'),
    };
  }

  if (
    moduleName === 'react-native-maps' &&
    platform === 'android' &&
    !origin.includes('/shims/')
  ) {
    return {
      type: 'sourceFile',
      filePath: path.resolve(__dirname, 'shims/react-native-maps.android.tsx'),
    };
  }

  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;

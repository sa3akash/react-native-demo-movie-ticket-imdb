import { createIconSet } from '@react-native-vector-icons/common';

import icoMoonConfig from '../../selection.json';

const CustomIcon = createIconSet(
  icoMoonConfig.icons.reduce((acc, icon) => {
    acc[icon.properties.name] = icon.properties.code;
    return acc;
  }, {} as Record<string, number>),
  {
    postScriptName: 'AppIcons',
    fontFileName: 'app_icons.ttf',
    fontSource: require('../assets/fonts/app_icons.ttf'), // optional, for dynamic loading. Can also be a local file uri.
  },
);

export default CustomIcon;

import { Platform, TextStyle } from 'react-native';
import { palette } from './colors';

const family = Platform.select({ ios: 'System', default: 'sans-serif' });

export const type: Record<string, TextStyle> = {
  display: { fontFamily: family, fontSize: 34, fontWeight: '700', color: palette.ink, letterSpacing: 0.2 },
  title: { fontFamily: family, fontSize: 24, fontWeight: '700', color: palette.ink },
  heading: { fontFamily: family, fontSize: 18, fontWeight: '600', color: palette.ink },
  body: { fontFamily: family, fontSize: 15, fontWeight: '400', color: palette.inkSoft, lineHeight: 22 },
  bodyStrong: { fontFamily: family, fontSize: 15, fontWeight: '600', color: palette.ink },
  caption: { fontFamily: family, fontSize: 13, fontWeight: '500', color: palette.inkFaint },
  micro: { fontFamily: family, fontSize: 11, fontWeight: '600', color: palette.inkFaint, letterSpacing: 0.8 },
};

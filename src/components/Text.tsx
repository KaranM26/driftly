import React from 'react';
import { Text as RNText, TextProps } from 'react-native';
import { type } from '../theme';

// Thin wrapper so every label inherits the calm default style.
export function Text({ style, ...rest }: TextProps) {
  return <RNText {...rest} style={[type.body, style]} />;
}

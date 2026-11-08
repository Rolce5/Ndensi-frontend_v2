import React from 'react';
import Svg, { Path, Circle } from 'react-native-svg';

type Props = {
  size?: number;
  light?: boolean;
};

export function Logo({
  size = 40,
  light = false,
}: Props) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      accessible
      accessibilityLabel="Ndensi"
    >
      <Path
        d="M24 3C24 3 8 20 8 31a16 16 0 0 0 32 0C40 20 24 3 24 3Z"
        fill={light ? '#fff' : '#0e6ba8'}
      />

      <Path
        d="M24 44c-8 0-9-9-4-14 4 6 11 6 16 2-1 7-5 12-12 12Z"
        fill="#1f7a4d"
      />

      <Circle
        cx="33"
        cy="14"
        r="3.5"
        fill="#d9a21b"
      />
    </Svg>
  );
}
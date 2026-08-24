import React from 'react';
import Svg, { Circle, Rect, Path, G } from 'react-native-svg';

// Login: carteira com moedas e linha de crescimento
export function FinanceIllustration({ width = 220, height = 170 }) {
  return (
    <Svg width={width} height={height} viewBox="0 0 220 170">
      <Circle cx="110" cy="90" r="75" fill="#DBEAFE" />
      <Rect x="45" y="70" width="130" height="80" rx="14" fill="#2563EB" />
      <Rect x="45" y="58" width="130" height="26" rx="10" fill="#1E40AF" />
      <Rect x="135" y="98" width="40" height="28" rx="8" fill="#93C5FD" />
      <Circle cx="160" cy="112" r="6" fill="#1E40AF" />
      <Circle cx="70" cy="40" r="14" fill="#FBBF24" />
      <Circle cx="70" cy="40" r="9" fill="#F59E0B" />
      <Circle cx="100" cy="30" r="11" fill="#FBBF24" />
      <Circle cx="100" cy="30" r="7" fill="#F59E0B" />
      <Path
        d="M150 50 L165 35 L180 45 L200 20"
        stroke="#16A34A"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path d="M190 20 L200 20 L200 30" stroke="#16A34A" strokeWidth="4" fill="none" strokeLinecap="round" />
    </Svg>
  );
}

// Dashboard: barras de crescimento e cofrinho
export function DashboardIllustration({ width = 120, height = 100 }) {
  return (
    <Svg width={width} height={height} viewBox="0 0 120 100">
      <Rect x="10" y="55" width="16" height="35" rx="4" fill="#93C5FD" />
      <Rect x="32" y="40" width="16" height="50" rx="4" fill="#60A5FA" />
      <Rect x="54" y="25" width="16" height="65" rx="4" fill="#2563EB" />
      <Path d="M12 48 L40 32 L62 18" stroke="#16A34A" strokeWidth="3" fill="none" strokeLinecap="round" />
      <G>
        <Path
          d="M80 60 C80 45 118 45 118 60 L118 72 C118 80 110 84 100 84 L96 84 L96 90 L88 90 L88 84 C83 82 80 78 80 72 Z"
          fill="#F472B6"
        />
        <Circle cx="110" cy="62" r="2.5" fill="#831843" />
        <Rect x="92" y="50" width="14" height="4" rx="2" fill="#831843" />
        <Circle cx="118" cy="68" r="5" fill="#F9A8D4" />
      </G>
    </Svg>
  );
}

// Perfil: avatar simples
export function AvatarIllustration({ size = 80 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 80 80">
      <Circle cx="40" cy="40" r="40" fill="#DBEAFE" />
      <Circle cx="40" cy="32" r="14" fill="#2563EB" />
      <Path d="M14 70 C14 52 66 52 66 70 Z" fill="#2563EB" />
    </Svg>
  );
}

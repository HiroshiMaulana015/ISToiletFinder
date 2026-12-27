import React from 'react';
import { StyleSheet } from 'react-native';

export interface MarkerVisual {
  color: string;
  size: number;
}

const DEFAULT_COLOR = '#305CDE';
const DEFAULT_SIZE = 28;

function isTransparentColor(value: unknown): boolean {
  if (typeof value !== 'string') return true;
  const normalized = value.trim().toLowerCase();
  return normalized === '' || normalized === 'transparent';
}

/**
 * Extracts teardrop color and diameter from nested React Native marker children
 * (such as ToiletMapMarker) so Leaflet divIcons mirror native marker states.
 */
export function extractMarkerVisual(
  children: React.ReactNode,
  pinColor?: string
): MarkerVisual {
  let detectedColor: string | undefined;
  let detectedSize: number | undefined;

  const visit = (node: React.ReactNode): void => {
    if (!node) return;
    if (Array.isArray(node)) {
      for (const item of node) {
        visit(item);
      }
      return;
    }
    if (!React.isValidElement(node)) return;

    const props = node.props as {
      style?: unknown;
      children?: React.ReactNode;
    };

    if (props.style) {
      const flat = StyleSheet.flatten(props.style as any) as
        | { backgroundColor?: unknown; width?: unknown }
        | undefined;
      if (flat) {
        const bg = flat.backgroundColor;
        const w = flat.width;
        const validWidth = typeof w === 'number' && w >= 16 && w <= 52;
        if (!detectedColor && !isTransparentColor(bg) && validWidth) {
          detectedColor = String(bg);
          detectedSize = w;
        }
      }
    }

    if (props.children) {
      visit(props.children);
    }
  };

  visit(children);

  return {
    color: detectedColor ?? pinColor ?? DEFAULT_COLOR,
    size: detectedSize ?? DEFAULT_SIZE,
  };
}

import React, {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import { StyleSheet, View } from 'react-native';
import Constants, { ExecutionEnvironment } from 'expo-constants';
import { WebView, WebViewMessageEvent } from 'react-native-webview';
import { extractMarkerVisual } from './extractMarkerVisual';

const useNativeMaps =
  Constants.executionEnvironment === ExecutionEnvironment.StoreClient ||
  Boolean(process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY);

const WebViewComponent = WebView as unknown as React.ComponentType<any>;

// eslint-disable-next-line @typescript-eslint/no-var-requires
const NativeMaps = useNativeMaps ? require('react-native-maps') : null;

export interface LatLng {
  latitude: number;
  longitude: number;
}

export interface Region extends LatLng {
  latitudeDelta: number;
  longitudeDelta: number;
}

export interface Camera {
  center?: LatLng;
  heading?: number;
  pitch?: number;
  zoom?: number;
}

export interface MapPressEvent {
  nativeEvent: {
    coordinate: LatLng;
    action?: string;
  };
}

interface MarkerSpec {
  id: string;
  latitude: number;
  longitude: number;
  color: string;
  size: number;
  draggable: boolean;
  onPress?: (event: MapPressEvent) => void;
  onDragEnd?: (event: MapPressEvent) => void;
}

interface CircleSpec {
  id: string;
  latitude: number;
  longitude: number;
  radius: number;
  strokeColor: string;
  strokeWidth: number;
  fillColor: string;
}

interface PolylineSpec {
  id: string;
  coordinates: LatLng[];
  strokeColor: string;
  strokeWidth: number;
  dashArray?: string;
}

interface AndroidLeafletContextValue {
  upsertMarker: (spec: MarkerSpec) => void;
  removeMarker: (id: string) => void;
  upsertCircle: (spec: CircleSpec) => void;
  removeCircle: (id: string) => void;
  upsertPolyline: (spec: PolylineSpec) => void;
  removePolyline: (id: string) => void;
}

const AndroidLeafletContext = createContext<AndroidLeafletContextValue | null>(
  null
);

function deltaToZoom(latitudeDelta?: number): number {
  return Math.max(
    3,
    Math.min(18, Math.round(Math.log2(360 / Math.max(0.0005, latitudeDelta || 0.05))))
  );
}

function makeLeafletHtml(start: Region, interactive: boolean): string {
  const zoom = deltaToZoom(start.latitudeDelta);
  return `<!doctype html>
<html>
  <head>
    <meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no" />
    <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
    <style>
      html, body, #map { height: 100%; width: 100%; margin: 0; padding: 0; background: #e5e7eb; }
    </style>
  </head>
  <body>
    <div id="map"></div>
    <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
    <script>
      const map = L.map('map', {
        center: [${start.latitude}, ${start.longitude}],
        zoom: ${zoom},
        zoomControl: false,
        attributionControl: false,
        dragging: ${interactive},
        scrollWheelZoom: ${interactive},
        doubleClickZoom: ${interactive},
        touchZoom: ${interactive},
        tap: ${interactive}
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19
      }).addTo(map);

      const markersLayer = L.layerGroup().addTo(map);
      const circlesLayer = L.layerGroup().addTo(map);
      const polylinesLayer = L.layerGroup().addTo(map);

      const post = (payload) => {
        window.ReactNativeWebView && window.ReactNativeWebView.postMessage(JSON.stringify(payload));
      };

      const makeIcon = (color, size) => {
        const dot = Math.max(6, Math.round(size * 0.36));
        return L.divIcon({
          html: '<div style="width:' + size + 'px;height:' + size + 'px;border-radius:50% 50% 2px 50%;transform:rotate(45deg);background:' + color + ';border:1.5px solid #ffffff;box-shadow:0 2px 6px rgba(0,0,0,0.32);display:flex;align-items:center;justify-content:center;"><div style="width:' + dot + 'px;height:' + dot + 'px;border-radius:50%;background:#ffffff;"></div></div>',
          className: '',
          iconSize: [size, size],
          iconAnchor: [size / 2, size]
        });
      };

      window.__syncLayers = (data) => {
        markersLayer.clearLayers();
        (data.markers || []).forEach((m) => {
          const mk = L.marker([m.latitude, m.longitude], {
            icon: makeIcon(m.color, m.size),
            draggable: Boolean(m.draggable)
          }).addTo(markersLayer);
          mk.on('click', (e) => {
            L.DomEvent.stopPropagation(e);
            const ll = mk.getLatLng();
            post({ type: 'markerPress', id: m.id, latitude: ll.lat, longitude: ll.lng });
          });
          mk.on('dragend', () => {
            const ll = mk.getLatLng();
            post({ type: 'markerDragEnd', id: m.id, latitude: ll.lat, longitude: ll.lng });
          });
        });

        circlesLayer.clearLayers();
        (data.circles || []).forEach((c) => {
          L.circle([c.latitude, c.longitude], {
            radius: c.radius,
            color: c.strokeColor,
            weight: c.strokeWidth,
            fillColor: c.fillColor,
            fillOpacity: 0.2
          }).addTo(circlesLayer);
        });

        polylinesLayer.clearLayers();
        (data.polylines || []).forEach((p) => {
          if (p.coordinates && p.coordinates.length >= 2) {
            L.polyline(p.coordinates.map((pt) => [pt.latitude, pt.longitude]), {
              color: p.strokeColor,
              weight: p.strokeWidth,
              dashArray: p.dashArray || undefined
            }).addTo(polylinesLayer);
          }
        });
      };

      window.__animateTo = (lat, lng, zoomVal, durationSec) => {
        map.flyTo([lat, lng], zoomVal ?? map.getZoom(), { duration: durationSec ?? 0.35 });
      };

      window.__fitBounds = (coords) => {
        if (!coords || !coords.length) return;
        const b = L.latLngBounds(coords.map((c) => [c.latitude, c.longitude]));
        map.fitBounds(b, { padding: [48, 48] });
      };

      map.on('click', (e) => {
        post({ type: 'mapPress', latitude: e.latlng.lat, longitude: e.latlng.lng });
      });

      map.on('dragstart', () => {
        post({ type: 'panDrag' });
      });

      map.on('moveend', () => {
        const c = map.getCenter();
        const b = map.getBounds();
        post({
          type: 'regionChange',
          latitude: c.lat,
          longitude: c.lng,
          latitudeDelta: Math.abs(b.getNorth() - b.getSouth()) || 0.02,
          longitudeDelta: Math.abs(b.getEast() - b.getWest()) || 0.02,
          zoom: map.getZoom()
        });
      });
    </script>
  </body>
</html>`;
}

const LeafletAndroidMapView = forwardRef<any, any>(
  function LeafletAndroidMapView(
    {
      style,
      initialRegion,
      region,
      pointerEvents,
      onPress,
      onPanDrag,
      onRegionChangeComplete,
      children,
    },
    ref
  ) {
    const webRef = useRef<any>(null);
    const [loaded, setLoaded] = useState(false);

    const startRegion: Region = useMemo(
      () =>
        region ??
        initialRegion ?? {
          latitude: 41.0082,
          longitude: 28.9784,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        },
      []
    );

    const lastCameraRef = useRef<{
      center: LatLng;
      heading: number;
      pitch: number;
      zoom: number;
    }>({
      center: {
        latitude: startRegion.latitude,
        longitude: startRegion.longitude,
      },
      heading: 0,
      pitch: 0,
      zoom: deltaToZoom(startRegion.latitudeDelta),
    });

    const markersRef = useRef<Map<string, MarkerSpec>>(new Map());
    const circlesRef = useRef<Map<string, CircleSpec>>(new Map());
    const polylinesRef = useRef<Map<string, PolylineSpec>>(new Map());
    const syncTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const flushSync = useCallback(() => {
      if (!webRef.current || !loaded) return;
      const payload = {
        markers: Array.from(markersRef.current.values()).map((m) => ({
          id: m.id,
          latitude: m.latitude,
          longitude: m.longitude,
          color: m.color,
          size: m.size,
          draggable: m.draggable,
        })),
        circles: Array.from(circlesRef.current.values()),
        polylines: Array.from(polylinesRef.current.values()),
      };
      webRef.current.injectJavaScript(
        `window.__syncLayers && window.__syncLayers(${JSON.stringify(payload)}); true;`
      );
    }, [loaded]);

    const scheduleSync = useCallback(() => {
      if (syncTimerRef.current) clearTimeout(syncTimerRef.current);
      syncTimerRef.current = setTimeout(flushSync, 16);
    }, [flushSync]);

    useEffect(() => {
      if (loaded) flushSync();
    }, [loaded, flushSync]);

    useEffect(() => {
      return () => {
        if (syncTimerRef.current) clearTimeout(syncTimerRef.current);
      };
    }, []);

    const ctxValue = useMemo<AndroidLeafletContextValue>(
      () => ({
        upsertMarker: (spec) => {
          markersRef.current.set(spec.id, spec);
          scheduleSync();
        },
        removeMarker: (id) => {
          markersRef.current.delete(id);
          scheduleSync();
        },
        upsertCircle: (spec) => {
          circlesRef.current.set(spec.id, spec);
          scheduleSync();
        },
        removeCircle: (id) => {
          circlesRef.current.delete(id);
          scheduleSync();
        },
        upsertPolyline: (spec) => {
          polylinesRef.current.set(spec.id, spec);
          scheduleSync();
        },
        removePolyline: (id) => {
          polylinesRef.current.delete(id);
          scheduleSync();
        },
      }),
      [scheduleSync]
    );

    useImperativeHandle(ref, () => ({
      animateToRegion(target: Region, duration = 350) {
        if (!webRef.current || !target) return;
        const z = deltaToZoom(target.latitudeDelta);
        webRef.current.injectJavaScript(
          `window.__animateTo && window.__animateTo(${target.latitude}, ${target.longitude}, ${z}, ${Math.max(0.15, duration / 1000)}); true;`
        );
      },
      animateCamera(camera: Camera, opts?: { duration?: number }) {
        if (!webRef.current || !camera?.center) return;
        const z = camera.zoom ?? lastCameraRef.current.zoom;
        const sec = Math.max(0.15, (opts?.duration ?? 350) / 1000);
        webRef.current.injectJavaScript(
          `window.__animateTo && window.__animateTo(${camera.center.latitude}, ${camera.center.longitude}, ${z}, ${sec}); true;`
        );
      },
      async getCamera() {
        return lastCameraRef.current;
      },
      fitToCoordinates(coords: LatLng[]) {
        if (!webRef.current || !coords?.length) return;
        webRef.current.injectJavaScript(
          `window.__fitBounds && window.__fitBounds(${JSON.stringify(coords)}); true;`
        );
      },
    }));

    const html = useMemo(
      () => makeLeafletHtml(startRegion, pointerEvents !== 'none'),
      [startRegion, pointerEvents]
    );

    const handleMessage = (event: WebViewMessageEvent) => {
      try {
        const msg = JSON.parse(event.nativeEvent.data);
        if (msg.type === 'mapPress') {
          onPress?.({
            nativeEvent: {
              coordinate: { latitude: msg.latitude, longitude: msg.longitude },
              action: 'press',
            },
          });
        } else if (msg.type === 'markerPress') {
          const spec = markersRef.current.get(msg.id);
          spec?.onPress?.({
            nativeEvent: {
              coordinate: { latitude: msg.latitude, longitude: msg.longitude },
              action: 'marker-press',
            },
          });
        } else if (msg.type === 'markerDragEnd') {
          const spec = markersRef.current.get(msg.id);
          spec?.onDragEnd?.({
            nativeEvent: {
              coordinate: { latitude: msg.latitude, longitude: msg.longitude },
            },
          });
        } else if (msg.type === 'panDrag') {
          onPanDrag?.();
        } else if (msg.type === 'regionChange') {
          lastCameraRef.current = {
            center: { latitude: msg.latitude, longitude: msg.longitude },
            heading: 0,
            pitch: 0,
            zoom: msg.zoom ?? 13,
          };
          onRegionChangeComplete?.({
            latitude: msg.latitude,
            longitude: msg.longitude,
            latitudeDelta: msg.latitudeDelta,
            longitudeDelta: msg.longitudeDelta,
          });
        }
      } catch {
        // Ignore malformed WebView messages.
      }
    };

    return (
      <AndroidLeafletContext.Provider value={ctxValue}>
        <View style={[styles.container, style]} pointerEvents={pointerEvents}>
          <WebViewComponent
            ref={webRef}
            originWhitelist={['*']}
            source={{ html }}
            style={styles.webview}
            scrollEnabled={false}
            onLoadEnd={() => setLoaded(true)}
            onMessage={handleMessage}
          />
          {children}
        </View>
      </AndroidLeafletContext.Provider>
    );
  }
);

let layerSeq = 0;

function LeafletMarker({
  coordinate,
  pinColor,
  draggable,
  onPress,
  onDragEnd,
  children,
}: any) {
  const ctx = useContext(AndroidLeafletContext);
  const idRef = useRef(`m-${++layerSeq}`);
  const visual = extractMarkerVisual(children, pinColor);

  useEffect(() => {
    if (!ctx) return;
    ctx.upsertMarker({
      id: idRef.current,
      latitude: coordinate.latitude,
      longitude: coordinate.longitude,
      color: visual.color,
      size: visual.size,
      draggable: Boolean(draggable),
      onPress,
      onDragEnd,
    });
  }, [
    ctx,
    coordinate.latitude,
    coordinate.longitude,
    visual.color,
    visual.size,
    draggable,
    onPress,
    onDragEnd,
  ]);

  useEffect(() => {
    return () => {
      ctx?.removeMarker(idRef.current);
    };
  }, [ctx]);

  return null;
}

function LeafletCircle({
  center,
  radius,
  strokeColor,
  strokeWidth,
  fillColor,
}: any) {
  const ctx = useContext(AndroidLeafletContext);
  const idRef = useRef(`c-${++layerSeq}`);

  useEffect(() => {
    if (!ctx) return;
    ctx.upsertCircle({
      id: idRef.current,
      latitude: center.latitude,
      longitude: center.longitude,
      radius,
      strokeColor: strokeColor || '#305CDE',
      strokeWidth: strokeWidth ?? 2,
      fillColor: fillColor || strokeColor || '#305CDE',
    });
  }, [
    ctx,
    center.latitude,
    center.longitude,
    radius,
    strokeColor,
    strokeWidth,
    fillColor,
  ]);

  useEffect(() => {
    return () => {
      ctx?.removeCircle(idRef.current);
    };
  }, [ctx]);

  return null;
}

function LeafletPolyline({
  coordinates,
  strokeColor,
  strokeWidth,
  lineDashPattern,
}: any) {
  const ctx = useContext(AndroidLeafletContext);
  const idRef = useRef(`p-${++layerSeq}`);

  useEffect(() => {
    if (!ctx) return;
    ctx.upsertPolyline({
      id: idRef.current,
      coordinates,
      strokeColor: strokeColor || '#305CDE',
      strokeWidth: strokeWidth ?? 4,
      dashArray: lineDashPattern?.join(','),
    });
  }, [ctx, coordinates, strokeColor, strokeWidth, lineDashPattern]);

  useEffect(() => {
    return () => {
      ctx?.removePolyline(idRef.current);
    };
  }, [ctx]);

  return null;
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  webview: {
    flex: 1,
    backgroundColor: 'transparent',
  },
});

const ExportedMapView = useNativeMaps
  ? NativeMaps.default
  : LeafletAndroidMapView;
export const Marker = useNativeMaps ? NativeMaps.Marker : LeafletMarker;
export const Circle = useNativeMaps ? NativeMaps.Circle : LeafletCircle;
export const Polyline = useNativeMaps ? NativeMaps.Polyline : LeafletPolyline;

export default ExportedMapView;

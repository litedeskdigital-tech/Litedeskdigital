import AsyncStorage from '@react-native-async-storage/async-storage';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, AppState, StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import { PARLINE_HTML } from './parlineHtml';
import { fetchLiveRaces, racingDate } from './src/live.js';

const STORAGE_KEY = '@parline_v08_persisted_state';
const LIVE_KEY = '@parline_live_feed';
const BG = '#0b0f17';
/** How often to refresh while the app is open: often enough for prices, scratchings and results. */
const REFRESH_MS = 3 * 60 * 1000;

/** A JS literal of a JSON string that cannot close the page's <script> element. */
function safeLiteral(json) {
  if (!json) return 'null';
  try {
    JSON.parse(json);
  } catch {
    return 'null';
  }
  return json.replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
}

/**
 * Saved app state and the last live feed are embedded straight into the page (an inline-HTML page has no stable
 * origin on Android, so its localStorage cannot be relied on). Later feeds arrive through injectJavaScript.
 */
function buildHtml(savedJson, liveJson) {
  return PARLINE_HTML
    .replace('/*__NATIVE_STATE__*/null', safeLiteral(savedJson))
    .replace('/*__LIVE_DATA__*/null', safeLiteral(liveJson));
}

export default function App() {
  const [boot, setBoot] = useState(null); // { saved, live } once storage is read
  const web = useRef(null);
  const pageReady = useRef(false);
  const pending = useRef(null);
  const timer = useRef(null);
  const inFlight = useRef(false);

  useEffect(() => {
    AsyncStorage.multiGet([STORAGE_KEY, LIVE_KEY])
      .then(([[, saved], [, live]]) => setBoot({ saved, live }))
      .catch(() => setBoot({ saved: null, live: null }));
  }, []);

  const flush = useCallback(() => {
    clearTimeout(timer.current);
    if (pending.current == null) return;
    const value = pending.current;
    pending.current = null;
    AsyncStorage.setItem(STORAGE_KEY, value).catch(() => {});
  }, []);

  const inject = useCallback((code) => {
    if (pageReady.current) web.current?.injectJavaScript(`${code};true;`);
  }, []);

  const refresh = useCallback(async () => {
    if (inFlight.current) return;
    inFlight.current = true;
    try {
      const live = await fetchLiveRaces({ date: racingDate() });
      const json = JSON.stringify(live);
      AsyncStorage.setItem(LIVE_KEY, json).catch(() => {});
      inject(`window.parlineApplyLive(${safeLiteral(json)})`);
    } catch (e) {
      inject(`window.parlineLiveError(${JSON.stringify(String(e?.message || e))})`);
    } finally {
      inFlight.current = false;
    }
  }, [inject]);

  // Refresh on open, every few minutes while open, and on returning to the app; save on going to the background.
  useEffect(() => {
    if (!boot) return undefined;
    let interval = setInterval(refresh, REFRESH_MS);
    const sub = AppState.addEventListener('change', (s) => {
      if (s === 'active') {
        refresh();
        clearInterval(interval);
        interval = setInterval(refresh, REFRESH_MS);
      } else {
        clearInterval(interval);
        flush();
      }
    });
    return () => { sub.remove(); clearInterval(interval); flush(); };
  }, [boot, refresh, flush]);

  const onMessage = useCallback((event) => {
    let msg;
    try { msg = JSON.parse(event.nativeEvent.data); } catch { return; }
    if (msg?.type === 'SYNC_STATE' && typeof msg.payload === 'string') {
      pending.current = msg.payload;
      clearTimeout(timer.current);
      timer.current = setTimeout(flush, 1000);
    } else if (msg?.type === 'REFRESH') {
      refresh();
    }
  }, [flush, refresh]);

  const onLoadEnd = useCallback(() => {
    if (pageReady.current) return;
    pageReady.current = true;
    refresh();
  }, [refresh]);

  // Built once per launch: rebuilding it would reload the page.
  const source = useMemo(
    () => (boot ? { html: buildHtml(boot.saved, boot.live), baseUrl: 'https://parline.local/' } : null),
    [boot],
  );

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        <StatusBar style="light" backgroundColor={BG} />
        {source ? (
          <WebView
            ref={web}
            originWhitelist={['*']}
            source={source}
            onMessage={onMessage}
            onLoadEnd={onLoadEnd}
            javaScriptEnabled
            domStorageEnabled
            allowFileAccess={false}
            setSupportMultipleWindows={false}
            overScrollMode="never"
            textZoom={100}
            style={styles.webview}
            startInLoadingState
            renderLoading={() => <Loader />}
          />
        ) : (
          <Loader />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

function Loader() {
  return (
    <View style={styles.loader}>
      <ActivityIndicator size="large" color="#38bdf8" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: BG },
  loader: { ...StyleSheet.absoluteFillObject, backgroundColor: BG, alignItems: 'center', justifyContent: 'center' },
  webview: { flex: 1, backgroundColor: BG },
});

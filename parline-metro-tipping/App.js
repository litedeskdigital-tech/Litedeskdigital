import AsyncStorage from '@react-native-async-storage/async-storage';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, AppState, StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import { PARLINE_HTML } from './parlineHtml';

const STORAGE_KEY = '@parline_v08_persisted_state';
const PLACEHOLDER = '/*__NATIVE_STATE__*/null';
const BG = '#0b0f17';

/**
 * Embeds the saved state straight into the page instead of seeding WebView localStorage: an inline-HTML page has
 * no stable origin on Android, so localStorage there could be unavailable or wiped, and the old
 * injectedJavaScriptBeforeContentLoaded seeding raced the page script. `<` is escaped so a saved string can
 * never close the <script> element.
 */
function buildHtml(savedJson) {
  let literal = 'null';
  if (savedJson) {
    try {
      JSON.parse(savedJson);
      literal = savedJson.replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
    } catch {
      literal = 'null';
    }
  }
  return PARLINE_HTML.replace(PLACEHOLDER, literal);
}

export default function App() {
  const [saved, setSaved] = useState(undefined); // undefined = still loading
  const pending = useRef(null);
  const timer = useRef(null);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((v) => setSaved(v ?? null))
      .catch(() => setSaved(null));
  }, []);

  const flush = useCallback(() => {
    clearTimeout(timer.current);
    if (pending.current == null) return;
    const value = pending.current;
    pending.current = null;
    AsyncStorage.setItem(STORAGE_KEY, value).catch(() => {});
  }, []);

  // Write at most once a second, and always when the app goes to the background.
  useEffect(() => {
    const sub = AppState.addEventListener('change', (s) => { if (s !== 'active') flush(); });
    return () => { sub.remove(); flush(); };
  }, [flush]);

  const onMessage = useCallback((event) => {
    try {
      const msg = JSON.parse(event.nativeEvent.data);
      if (msg?.type === 'SYNC_STATE' && typeof msg.payload === 'string') {
        pending.current = msg.payload;
        clearTimeout(timer.current);
        timer.current = setTimeout(flush, 1000);
      }
    } catch {
      // ignore malformed messages
    }
  }, [flush]);

  // Built once per launch: rebuilding on every save would reload the WebView.
  const source = useMemo(
    () => (saved === undefined ? null : { html: buildHtml(saved), baseUrl: 'https://parline.local/' }),
    [saved],
  );

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        <StatusBar style="light" backgroundColor={BG} />
        {source ? (
          <WebView
            originWhitelist={['*']}
            source={source}
            onMessage={onMessage}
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

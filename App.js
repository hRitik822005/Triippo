import { useEffect, useState } from 'react';
import { BackHandler, Image, Pressable, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { api } from './src/api';
import { s } from './src/theme';
import HomeScreen from './src/screens/HomeScreen';
import DetailScreen from './src/screens/DetailScreen';
import AuthScreen from './src/screens/AuthScreen';
import FormScreen from './src/screens/FormScreen';

export default function App() {
  const [user, setUser] = useState(null);
  const [listingId, setListingId] = useState(null);
  const [showAuth, setShowAuth] = useState(false);

  const [form, setForm] = useState(null); // {} for new, a listing for edit

  useEffect(() => {
    api('/me').then((d) => setUser(d.user)).catch(() => {});
  }, []);

  const goBack = () => (showAuth ? setShowAuth(false) : form ? setForm(null) : setListingId(null));

  // Android back button
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (!showAuth && !form && !listingId) return false;
      goBack();
      return true;
    });
    return () => sub.remove();
  }, [showAuth, form, listingId]);

  const logout = () => api('/logout', {}).then(() => setUser(null)).catch(() => {});

  let screen;
  if (showAuth) {
    screen = <AuthScreen onDone={(u) => { setUser(u); setShowAuth(false); }} />;
  } else if (form) {
    screen = <FormScreen listing={form} onSaved={(id) => { setForm(null); setListingId(id); }} />;
  } else if (listingId) {
    screen = <DetailScreen id={listingId} user={user} onLogin={() => setShowAuth(true)}
      onEdit={setForm} onDeleted={() => setListingId(null)} />;
  } else {
    screen = <HomeScreen onOpen={setListingId} />;
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16 }}>
          {showAuth || form || listingId ? (
            <Pressable onPress={goBack}><Text style={s.link}>Back</Text></Pressable>
          ) : (
            <Image source={require('./assets/logo.png')} style={{ width: 80, height: 56 }} resizeMode="contain" />
          )}
          {!showAuth && !form && !listingId && (
            <Pressable onPress={() => (user ? setForm({}) : setShowAuth(true))}>
              <Text style={s.link}>Add listing</Text>
            </Pressable>
          )}
          {!showAuth && !form && (
            <Pressable onPress={user ? logout : () => setShowAuth(true)}>
              <Text style={s.link}>{user ? 'Log out' : 'Log in'}</Text>
            </Pressable>
          )}
        </View>
        {screen}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
import { useState } from 'react';
import { Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { upload } from '../api';
import { RED, s } from '../theme';
import { CATEGORIES } from './HomeScreen';

const FIELDS = ['title', 'description', 'price', 'country', 'location'];

export default function FormScreen({ listing, onSaved }) {
  const [form, setForm] = useState(() => ({
    ...Object.fromEntries(FIELDS.map((f) => [f, String(listing[f] ?? '')])),
    category: listing.category || '',
  }));
  const [photo, setPhoto] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const pickPhoto = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsEditing: true, quality: 0.7 });
    if (!result.canceled) setPhoto(result.assets[0]);
  };

  const save = () => {
    setError('');
    setBusy(true);
    const data = new FormData();
    Object.entries(form).forEach(([k, v]) => data.append(`listing[${k}]`, v));
    if (photo) {
      data.append('listing[image]', { uri: photo.uri, name: 'photo.jpg', type: photo.mimeType || 'image/jpeg' });
    }
    upload(listing._id ? `/listings/${listing._id}` : '/listings', data, listing._id ? 'PUT' : 'POST')
      .then((d) => onSaved(d._id))
      .catch((e) => { setError(e.message); setBusy(false); });
  };

  const uri = photo?.uri || listing.image?.url;

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView contentContainerStyle={s.page} keyboardShouldPersistTaps="handled">
        <Text style={s.title}>{listing._id ? 'Edit listing' : 'Create a listing'}</Text>
        {!!uri && <Image source={{ uri }} style={s.image} />}
        <Pressable onPress={pickPhoto}><Text style={s.link}>Choose photo</Text></Pressable>
        {FIELDS.map((f) => (
          <TextInput key={f} style={s.input} placeholder={f[0].toUpperCase() + f.slice(1)} value={form[f]}
            onChangeText={(v) => setForm({ ...form, [f]: v })}
            multiline={f === 'description'} keyboardType={f === 'price' ? 'numeric' : 'default'} />
        ))}
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 16 }}>
          {CATEGORIES.map((c) => (
            <Pressable key={c} onPress={() => setForm({ ...form, category: c })}>
              <Text style={[s.link, { color: form.category === c ? RED : '#555' }]}>{c}</Text>
            </Pressable>
          ))}
        </View>
        {!!error && <Text style={s.link}>{error}</Text>}
        <Pressable style={s.button} onPress={save} disabled={busy}>
          <Text style={s.buttonText}>{busy ? 'Saving...' : 'Save listing'}</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
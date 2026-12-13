import { useEffect, useState } from 'react';
import { Alert, Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { WebView } from 'react-native-webview';
import { api, API_URL } from '../api';
import { RED, s } from '../theme';

const mapHtml = ([lng, lat]) => `<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css">
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
<div id="map" style="position:fixed;inset:0"></div>
<script>
const p = [${Number(lat)}, ${Number(lng)}];
const map = L.map('map').setView(p, 10);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '&copy; OpenStreetMap contributors' }).addTo(map);
L.marker(p).addTo(map);
</script>`;

export default function DetailScreen({ id, user, onLogin, onEdit, onDeleted }) {
  const [listing, setListing] = useState(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    api(`/listings/${id}`).then(setListing).catch((e) => setError(e.message));
  }, [id]);

  const addReview = () => {
    setError('');
    api(`/listings/${id}/reviews`, { review: { rating, comment } })
      .then((data) => { setListing(data); setComment(''); })
      .catch((e) => setError(e.message));
  };

  const confirmDelete = (action) =>
    Alert.alert('Delete?', 'This cannot be undone.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => action().catch((e) => setError(e.message)) },
    ]);
  const deleteListing = () => api(`/listings/${id}`, null, 'DELETE').then(onDeleted);
  const deleteReview = (r) => api(`/listings/${id}/reviews/${r}`, null, 'DELETE').then(setListing);

  if (!listing) return <Text style={[s.text, s.page]}>{error || 'Loading...'}</Text>;

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView contentContainerStyle={s.page} keyboardShouldPersistTaps="handled">
        <Image source={{ uri: listing.image?.url }} style={s.image} />
        <Text style={s.title}>{listing.title}</Text>
        <Text style={s.text}>Hosted by {listing.owner?.username}</Text>
        <Text style={s.text}>{listing.description}</Text>
        <Text style={s.text}>{listing.location}, {listing.country}</Text>
        <Text style={s.bold}>₹{listing.price?.toLocaleString('en-IN')} per night</Text>

        {listing.geometry?.coordinates?.length === 2 && (
          <View style={{ height: 260 }}>
            <WebView originWhitelist={['*']} source={{ html: mapHtml(listing.geometry.coordinates), baseUrl: API_URL }} />
          </View>
        )}

        {user && user._id === listing.owner?._id && (
          <View style={{ flexDirection: 'row', gap: 24 }}>
            <Pressable onPress={() => onEdit(listing)}><Text style={s.link}>Edit listing</Text></Pressable>
            <Pressable onPress={() => confirmDelete(deleteListing)}><Text style={s.link}>Delete listing</Text></Pressable>
          </View>
        )}

        <Text style={s.title}>Reviews</Text>
        {listing.reviews.map((r) => (
          <View key={r._id}>
            <Text style={s.bold}>{r.author?.username}  {'★'.repeat(r.rating)}</Text>
            <Text style={s.text}>{r.comment}</Text>
            {user && user._id === r.author?._id && (
              <Pressable onPress={() => confirmDelete(() => deleteReview(r._id))}><Text style={s.link}>Delete review</Text></Pressable>
            )}
          </View>
        ))}

        {user ? (
          <View style={{ gap: 12 }}>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {[1, 2, 3, 4, 5].map((n) => (
                <Pressable key={n} onPress={() => setRating(n)}>
                  <Text style={{ fontSize: 32, color: n <= rating ? RED : '#ccc' }}>★</Text>
                </Pressable>
              ))}
            </View>
            <TextInput style={s.input} placeholder="Write your review" value={comment} onChangeText={setComment} multiline />
            <Pressable style={s.button} onPress={addReview}>
              <Text style={s.buttonText}>Post review</Text>
            </Pressable>
          </View>
        ) : (
          <Pressable onPress={onLogin}><Text style={s.link}>Log in to write a review</Text></Pressable>
        )}
        {!!error && <Text style={s.link}>{error}</Text>}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
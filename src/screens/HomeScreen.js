import { useEffect, useState } from 'react';
import { FlatList, Image, ImageBackground, Pressable, ScrollView, Switch, Text, TextInput, View } from 'react-native';
import { api } from '../api';
import { RED, s } from '../theme';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const CATEGORIES = ['Trending', 'Rooms', 'Iconic Cities', 'Mountain', 'Castles', 'Beach', 'Camping', 'Farm', 'Arctic', 'Dome', 'Boats'];

export default function HomeScreen({ onOpen }) {
  const [listings, setListings] = useState([]);
  const [query, setQuery] = useState('');
  const [message, setMessage] = useState('Loading...');

  const [category, setCategory] = useState('');
  const [tax, setTax] = useState(false);

  const load = (q = '', c = '') => {
    setCategory(c);
    setMessage('Loading...');
    setListings([]);
    const key = `listings:${q}:${c}`;
    api(`/listings?q=${encodeURIComponent(q)}&category=${encodeURIComponent(c)}`)
      .then((data) => {
        setListings(data);
        setMessage('No places found');
        AsyncStorage.setItem(key, JSON.stringify(data)).catch(() => {});
      })
      .catch(async (e) => {
        const saved = await AsyncStorage.getItem(key).catch(() => null);
        if (saved) setListings(JSON.parse(saved));
        else setMessage(e.message);
      });
  };

  useEffect(() => load(), []);

  return (
    <View style={{ flex: 1 }}>
      <View style={{ paddingHorizontal: 16 }}>
        <TextInput style={s.input} placeholder="Search by location" value={query}
          onChangeText={setQuery} onSubmitEditing={() => load(query)} returnKeyType="search" />
      </View>
      <ScrollView horizontal style={{ flexGrow: 0, flexShrink: 0 }} contentContainerStyle={{ paddingHorizontal: 16, gap: 18 }}>
        {['', ...CATEGORIES].map((c) => (
          <Pressable key={c} onPress={() => { setQuery(''); load('', c); }}>
            <Text style={[s.link, { color: c === category ? RED : '#555' }]}>{c || 'All'}</Text>
          </Pressable>
        ))}
      </ScrollView>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16 }}>
        <Text style={s.text}>Show GST</Text>
        <Switch value={tax} onValueChange={setTax} />
      </View>
      <FlatList
        data={listings}
        keyExtractor={(item) => item._id}
        contentContainerStyle={s.page}
        ListHeaderComponent={
          <ImageBackground source={require('../../assets/hero.jpg')} style={{ height: 180, justifyContent: 'flex-end', padding: 16, marginBottom: 16 }} imageStyle={{ borderRadius: 16 }}>
            <Text style={[s.title, { color: '#fff' }]}>Life is Journey, not a Destination</Text>
          </ImageBackground>
        }
        ListEmptyComponent={<Text style={s.text}>{message}</Text>}
        renderItem={({ item }) => (
          <Pressable onPress={() => onOpen(item._id)} style={{ marginBottom: 12, gap: 4 }}>
            <Image source={{ uri: item.image?.url }} style={s.image} />
            <Text style={s.bold}>{item.title}</Text>
            <Text style={s.text}>₹{item.price?.toLocaleString('en-IN')} per night{tax ? ' + 18% GST' : ''}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}
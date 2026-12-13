import { StyleSheet } from 'react-native';

export const RED = '#fe424d';

export const s = StyleSheet.create({
  page: { padding: 16, gap: 12 },
  title: { fontSize: 24, fontWeight: '700', color: '#222' },
  bold: { fontSize: 16, fontWeight: '600', color: '#222' },
  text: { fontSize: 15, color: '#555', lineHeight: 22 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12, fontSize: 16, color: '#222' },
  button: { backgroundColor: RED, borderRadius: 8, padding: 14, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  link: { color: RED, fontSize: 15, paddingVertical: 8 },
  image: { width: '100%', aspectRatio: 4 / 3, borderRadius: 16, backgroundColor: '#eee' },
});
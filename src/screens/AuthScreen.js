import { useState } from 'react';
import { Image, Pressable, ScrollView, Text, TextInput } from 'react-native';
import { api } from '../api';
import { s } from '../theme';

export default function AuthScreen({ onDone }) {
  const [isSignup, setIsSignup] = useState(false);
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');

  const field = (name, label, extra) => (
    <TextInput style={s.input} placeholder={label} autoCapitalize="none" value={form[name]}
      onChangeText={(v) => setForm({ ...form, [name]: v })} {...extra} />
  );

  const submit = () => {
    setError('');
    api(isSignup ? '/signup' : '/login', form)
      .then((d) => onDone(d.user))
      .catch((e) => setError(e.message));
  };

  return (
    <ScrollView contentContainerStyle={s.page} keyboardShouldPersistTaps="handled">
      <Image source={require('../../assets/signup.jpg')} style={{ width: '100%', height: 220, borderRadius: 16 }} />
      <Text style={s.title}>{isSignup ? 'Create your account' : 'Log in'}</Text>
      {field('username', 'Username')}
      {isSignup && field('email', 'Email', { keyboardType: 'email-address' })}
      {field('password', 'Password', { secureTextEntry: true })}
      {!!error && <Text style={s.link}>{error}</Text>}
      <Pressable style={s.button} onPress={submit}>
        <Text style={s.buttonText}>{isSignup ? 'Sign up' : 'Log in'}</Text>
      </Pressable>
      <Pressable onPress={() => { setIsSignup(!isSignup); setError(''); }}>
        <Text style={s.link}>{isSignup ? 'I already have an account' : 'Create a new account'}</Text>
      </Pressable>
    </ScrollView>
  );
}
# Triippo-

/* Authentication Screen*/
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

/* Rate & Review Screen */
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

/* Map Screen */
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

{listing.geometry?.coordinates?.length === 2 && (
  <View style={{ height: 260 }}>
    <WebView originWhitelist={['*']} source={{ html: mapHtml(listing.geometry.coordinates), baseUrl: API_URL }} />
  </View>
)}

import { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Link, router } from 'expo-router';

const broken: number = 'text';

export default function HomeScreen() { 
  const [likes, setLikes] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hello, World!</Text>
      <Text style={styles.title}>Kamalbek Abylay</Text>

      <Text style={styles.likes}>Likes: {likes}</Text>
      <Pressable onPress={() => setLikes(likes + 1)} style={styles.button}>
        <Text style={styles.buttonText}>Like</Text>
      </Pressable>

      <Link href="/events" asChild>
        <Pressable style={styles.eventsButton}>
          <Text style={styles.buttonText}>Events</Text>
        </Pressable>
      </Link>

      <Pressable
        style={styles.button}
        onPress={() => router.push('/account')}
      >
        <Text style={styles.buttonText}>Account</Text>
      </Pressable>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  title: { fontSize: 32 },
  likes: { fontSize: 20 },
  button: {
    minHeight: 44,
    paddingHorizontal: 24,
    justifyContent: 'center',
    backgroundColor: '#2563eb',
    borderRadius: 8,
  },
  eventsButton: {
    minHeight: 44,
    paddingHorizontal: 24,
    justifyContent: 'center',
    backgroundColor: '#2563eb',
    borderRadius: 8,
    marginTop: 20, 
  },
  buttonText: { color: '#fff', fontSize: 18 },
});
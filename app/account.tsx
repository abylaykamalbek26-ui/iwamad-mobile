import { useEffect, useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Redirect } from 'expo-router';
import { useAuth } from '../src/context/AuthContext';
import { signOutUser } from '../src/lib/auth';
import { decodeTokenPayload } from '../src/lib/jwt';

export default function AccountScreen() {
  const { user, status } = useAuth();
  const [expiresInMin, setExpiresInMin] = useState<number | null>(null);

  useEffect(() => {
    if (!user) {
      setExpiresInMin(null);
      return;
    }

    let cancelled = false;
    user.getIdToken().then((token) => {
      if (cancelled) {
        return;
      }
      const payload = decodeTokenPayload(token);
      setExpiresInMin(Math.round((payload.exp * 1000 - Date.now()) / 60000));
    });

    return () => {
      cancelled = true;
    };
  }, [user]);

  if (status === 'loading') {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>Checking sign-in</Text>
      </View>
    );
  }

  if (!user) {
    return <Redirect href="/login" />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Signed in as {user.email}</Text>
      {expiresInMin !== null && (
        <Text style={styles.subtext}>Token expires in {expiresInMin} min</Text>
      )}
      <Pressable style={styles.button} onPress={() => signOutUser()}>
        <Text style={styles.buttonText}>Sign out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  text: {
    fontSize: 18,
    fontWeight: '600',
  },
  subtext: {
    fontSize: 16,
    color: '#4b5563',
  },
  button: {
    minHeight: 44,
    paddingHorizontal: 24,
    backgroundColor: '#dc2626',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

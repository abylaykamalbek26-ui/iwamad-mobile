import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
} from 'react-native';
import { router } from 'expo-router';
import { sendMessage } from '../lib/chat';
import { askNotificationPermission } from '../lib/notifications';
import { useChat } from '../hooks/useChat';
import { useAuth } from '../context/AuthContext';

type Props = {
  eventId: number;
  eventTitle: string;
};

export function ChatPanel({ eventId, eventTitle }: Props) {
  const { user } = useAuth();
  const { messages, status } = useChat(eventId, eventTitle);
  const [text, setText] = useState('');

  useEffect(() => {
    askNotificationPermission();
  }, []);

  const trimmed = text.trim();
  const canSend = trimmed.length > 0;

  function handleSend() {
    if (!canSend) {
      return;
    }
    sendMessage(eventId, trimmed);
    setText('');
  }

  const newestFirst = [...messages].reverse();

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Live chat</Text>
      {user ? (
        <>
          <TextInput
            style={styles.input}
            placeholder="Write a message"
            maxLength={200}
            value={text}
            onChangeText={setText}
          />
          <Pressable
            style={[styles.sendButton, !canSend && styles.sendButtonDisabled]}
            disabled={!canSend}
            onPress={handleSend}
          >
            <Text style={styles.sendButtonText}>Send</Text>
          </Pressable>
        </>
      ) : (
        <Pressable
          style={styles.sendButton}
          onPress={() => router.push('/login')}
        >
          <Text style={styles.sendButtonText}>Sign in to chat</Text>
        </Pressable>
      )}

      {status === 'connecting' && <Text style={styles.status}>Connecting</Text>}
      {status === 'error' && <Text style={styles.status}>Chat unavailable</Text>}
      {status === 'live' && newestFirst.length === 0 && (
        <Text style={styles.status}>No messages yet</Text>
      )}

      {newestFirst.map((m) => (
        <View key={m.id} style={styles.messageRow}>
          <Text style={styles.messageText}>
            {m.author}: {m.text}
          </Text>
        </View>
      ))}
    </View>
  );
}

export default ChatPanel;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginTop: 24,
    borderTopWidth: 1,
    borderColor: '#ddd',
    paddingTop: 16,
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 10,
    marginBottom: 10,
    backgroundColor: '#fff',
  },
  sendButton: {
    minHeight: 44,
    backgroundColor: '#007AFF',
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  sendButtonDisabled: {
    opacity: 0.4,
  },
  sendButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  status: {
    color: '#666',
    marginBottom: 12,
  },
  messageRow: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  messageText: {
    fontSize: 15,
  },
});

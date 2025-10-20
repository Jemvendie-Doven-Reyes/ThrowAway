import { useRouter } from 'expo-router';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { auth, db } from '../../firebase';

export default function AddMatch() {
  const [teamA, setTeamA] = useState('');
  const [teamB, setTeamB] = useState('');
  const [schedule, setSchedule] = useState('');
  const router = useRouter();

  const handleAdd = async () => {
    if (!teamA || !teamB || !schedule) {
      return alert('Please fill out all fields');
    }

    try {
      await addDoc(collection(db, 'matches'), {
        userId: auth.currentUser.uid,
        teamA,
        teamB,
        schedule,
        createdAt: serverTimestamp(),
      });
      router.push('/match/list');
    } catch (error) {
      alert('Error adding match: ' + error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Add New Match</Text>
      <TextInput
        placeholder="Team A"
        value={teamA}
        onChangeText={setTeamA}
        style={styles.input}
      />
      <TextInput
        placeholder="Team B"
        value={teamB}
        onChangeText={setTeamB}
        style={styles.input}
      />
      <TextInput
        placeholder="Schedule (YYYY-MM-DD HH:MM)"
        value={schedule}
        onChangeText={setSchedule}
        style={styles.input}
      />
      <Button title="Add Match" color="#e65100" onPress={handleAdd} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fef5e6', // light wood court
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#e65100',
    textAlign: 'center',
    textShadowColor: '#ffcc80',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  input: {
    width: '100%',
    maxWidth: 400,
    borderWidth: 1,
    borderColor: '#ff9800',
    padding: 14,
    marginBottom: 16,
    borderRadius: 10,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
});

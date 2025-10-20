import { useLocalSearchParams, useRouter } from 'expo-router';
import { deleteDoc, doc, getDoc, updateDoc } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { db } from '../../firebase';

export default function EditMatch() {
  const { id } = useLocalSearchParams();
  const [teamA, setTeamA] = useState('');
  const [teamB, setTeamB] = useState('');
  const [schedule, setSchedule] = useState('');
  const router = useRouter();

  useEffect(() => {
    const loadMatch = async () => {
      const ref = doc(db, 'matches', id);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        const data = snap.data();
        setTeamA(data.teamA);
        setTeamB(data.teamB);
        setSchedule(data.schedule);
      } else {
        alert('Match not found');
        router.back();
      }
    };
    loadMatch();
  }, []);

  const handleUpdate = async () => {
    if (!teamA || !teamB || !schedule) {
      alert('Please fill out all fields');
      return;
    }
    const ref = doc(db, 'matches', id);
    await updateDoc(ref, { teamA, teamB, schedule });
    router.push('/match/list');
  };

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this match?')) {
      const ref = doc(db, 'matches', id);
      await deleteDoc(ref);
      router.push('/match/list');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Edit Match</Text>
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
      <Button title="Update Match" color="#e65100" onPress={handleUpdate} />
      <View style={{ height: 12 }} />
      <Button title="Delete Match" color="red" onPress={handleDelete} />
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

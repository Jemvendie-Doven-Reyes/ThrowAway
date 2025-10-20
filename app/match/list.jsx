import { useRouter } from 'expo-router';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { auth, db } from '../../firebase';

export default function MatchList() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const router = useRouter();

  useEffect(() => {
    const fetchMatches = async () => {
      setLoading(true);
      setErrorMsg('');
      try {
        const user = auth.currentUser;
        if (!user) {
          setErrorMsg('User not logged in.');
          setMatches([]);
          setLoading(false);
          return;
        }
        const q = query(collection(db, 'matches'), where('userId', '==', user.uid));
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setMatches(data);
      } catch (error) {
        setErrorMsg('Failed to load matches.');
      } finally {
        setLoading(false);
      }
    };
    fetchMatches();
  }, []);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.7}
      onPress={() => router.push({ pathname: '/match/edit', params: { id: item.id } })}
    >
      <Text style={styles.matchTitle}>
        {item.teamA} 🏀 vs {item.teamB}
      </Text>
      {item.schedule && <Text style={styles.schedule}>📅 {item.schedule}</Text>}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.homeButton} onPress={() => router.push('/home1')}>
        <Text style={styles.homeButtonText}>◀ Back</Text>
      </TouchableOpacity>

      <Text style={styles.heading}>ThrowAway: Basketball Matches</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#e65100" style={styles.loading} />
      ) : errorMsg ? (
        <Text style={styles.error}>{errorMsg}</Text>
      ) : matches.length === 0 ? (
        <Text style={styles.emptyText}>No matches yet. Add one to get started!</Text>
      ) : (
        <FlatList
          data={matches}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fef5e6', // light basketball court
    padding: 20,
    paddingTop: 50,
  },
  heading: {
    fontSize: 28,
    fontWeight: '700',
    color: '#e65100',
    marginBottom: 20,
    textAlign: 'center',
    textShadowColor: '#ffcc80',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    marginBottom: 16,
    borderRadius: 14,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    borderLeftWidth: 8,
    borderLeftColor: '#ff9800', // highlight like a court stripe
  },
  matchTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2e2e2e',
  },
  schedule: {
    fontSize: 14,
    color: '#555',
    marginTop: 6,
  },
  loading: {
    marginTop: 40,
  },
  error: {
    color: 'red',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 30,
  },
  emptyText: {
    fontSize: 16,
    color: '#777',
    textAlign: 'center',
    marginTop: 30,
  },
  homeButton: {
    position: 'absolute',
    top: 20,
    left: 20,
    backgroundColor: '#e65100',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 22,
    elevation: 3,
  },
  homeButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#fff',
  },
});

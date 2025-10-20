import { useRouter } from 'expo-router';
import { signOut } from 'firebase/auth';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { auth } from '../firebase';

export default function Home1() {
  const router = useRouter();

  const handleLogout = async () => {
    await signOut(auth);
    router.replace('/home'); // back to login screen
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to ThrowAway 🏀</Text>
      <Text style={styles.subtitle}>Manage your basketball matches easily</Text>

      <View style={styles.buttonGroup}>
        <TouchableOpacity style={styles.button} onPress={() => router.push('/match/list')}>
          <Text style={styles.buttonText}>View Matches</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => router.push('/match/add')}>
          <Text style={styles.buttonText}>Add Match</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fef5e6', // light basketball court tone
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#e65100',
    marginBottom: 6,
    textShadowColor: '#ffcc80',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  subtitle: {
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
    marginBottom: 32,
  },
  buttonGroup: {
    width: '100%',
    maxWidth: 300,
    gap: 16,
    marginBottom: 40,
  },
  button: {
    backgroundColor: '#e65100',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  logoutButton: {
    marginTop: 24,
  },
  logoutText: {
    color: '#e63946',
    fontSize: 16,
    fontWeight: '600',
  },
});

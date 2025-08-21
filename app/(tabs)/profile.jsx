import { StyleSheet, View, ScrollView, TouchableOpacity, Image } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
  const profileStats = [
    { label: 'Followers', value: '1.2K' },
    { label: 'Following', value: '345' },
    { label: 'Posts', value: '89' },
  ];

  const menuItems = [
    { icon: 'settings', label: 'Settings' },
    { icon: 'bookmark', label: 'Saved Items' },
    { icon: 'card', label: 'Payment Methods' },
    { icon: 'help-circle', label: 'Help & Support' },
    { icon: 'log-out', label: 'Logout' },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Profile Header */}
      <ThemedView style={styles.profileHeader}>
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face' }}
          style={styles.avatar}
        />
        <ThemedText type="title" style={styles.name}>Simon Ngugi</ThemedText>
        <ThemedText style={styles.bio}>Mobile Developer & UX Enthusiast</ThemedText>
        
        <View style={styles.statsContainer}>
          {profileStats.map((stat, index) => (
            <View key={index} style={styles.statItem}>
              <ThemedText type="defaultSemiBold" style={styles.statValue}>{stat.value}</ThemedText>
              <ThemedText style={styles.statLabel}>{stat.label}</ThemedText>
            </View>
          ))}
        </View>
      </ThemedView>

      {/* Menu Items */}
      <ThemedView style={styles.menuSection}>
        {menuItems.map((item, index) => (
          <TouchableOpacity key={index} style={styles.menuItem}>
            <Ionicons name={item.icon} size={24} color="#333" />
            <ThemedText style={styles.menuLabel}>{item.label}</ThemedText>
            <Ionicons name="chevron-forward" size={20} color="#999" />
          </TouchableOpacity>
        ))}
      </ThemedView>

      {/* Skills */}
      <ThemedView style={styles.section}>
        <ThemedText type="subtitle" style={styles.othertitle}>Skills & Expertise</ThemedText>
        <View style={styles.skillsContainer}>
          {['React Native', 'UI/UX Design', 'JavaScript', 'TypeScript', 'Firebase'].map((skill) => (
            <View key={skill} style={styles.skillTag}>
              <ThemedText style={styles.skillText}>{skill}</ThemedText>
            </View>
          ))}
        </View>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  othertitle: {
    color: '#666',
    marginTop: 4,
    fontSize: 24,
  },
  profileHeader: {
    alignItems: 'center',
    padding: 30,
    paddingTop: 60,
    backgroundColor: 'white',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 15,
    borderWidth: 3,
    borderColor: '#007AFF',
  },
  name: {
    marginBottom: 5,
    color: '#1a1a1a',
    textAlign: 'center',
  },
  bio: {
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
    fontSize: 14,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 20,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    color: '#007AFF',
    fontWeight: '700',
  },
  statLabel: {
    color: '#666',
    fontSize: 12,
    marginTop: 4,
  },
  menuSection: {
    backgroundColor: 'white',
    margin: 20,
    borderRadius: 15,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  menuLabel: {
    flex: 1,
    marginLeft: 15,
    fontSize: 16,
    color: '#1a1a1a',
  },
  section: {
    margin: 20,
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 10,
  },
  skillTag: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    marginBottom: 10,
  },
  skillText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '500',
  },
});
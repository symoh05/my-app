import { StyleSheet, View, ScrollView, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen() {
  const featuredItems = [
    { id: 1, title: 'Discover', icon: 'compass', color: '#FF6B6B' },
    { id: 2, title: 'Learn', icon: 'book', color: '#4ECDC4' },
    { id: 3, title: 'Connect', icon: 'people', color: '#45B7D1' },
    { id: 4, title: 'Create', icon: 'brush', color: '#FFBE0B' },
  ];

  const recentActivities = [
    { id: 1, title: 'Completed Profile', time: '2 hours ago' },
    { id: 2, title: 'Started Course', time: '1 day ago' },
    { id: 3, title: 'Joined Community', time: '3 days ago' },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <ThemedView style={styles.header}>
        <View>
          <ThemedText type="title" style={styles.title}>Welcome Back!</ThemedText>
          <ThemedText style={styles.subtitle}>Ready to explore today?</ThemedText>
        </View>
        <TouchableOpacity style={styles.notificationBtn}>
          <Ionicons name="notifications" size={24} color="#333" />
        </TouchableOpacity>
      </ThemedView>

      {/* Quick Actions */}
      <ThemedView style={styles.section}>
        <ThemedText type="subtitle" style={styles.othertitle}>Quick Actions</ThemedText>
        <View style={styles.grid}>
          {featuredItems.map((item) => (
            <TouchableOpacity key={item.id} style={[styles.gridItem, { backgroundColor: item.color }]}>
              <Ionicons name={item.icon} size={32} color="white" />
              <ThemedText style={styles.gridText}>{item.title}</ThemedText>
            </TouchableOpacity>
          ))}
        </View>
      </ThemedView>

      {/* Recent Activity */}
      <ThemedView style={styles.section}>
        <ThemedText type="subtitle" style={styles.othertitle}>Recent Activity</ThemedText>
        {recentActivities.map((activity) => (
          <View key={activity.id} style={styles.activityItem}>
            <View style={styles.activityIcon}>
              <Ionicons name="time" size={20} color="#666" />
            </View>
            <View style={styles.activityContent}>
              <ThemedText style={styles.activityTitle}>{activity.title}</ThemedText>
              <ThemedText style={styles.activityTime}>{activity.time}</ThemedText>
            </View>
          </View>
        ))}
      </ThemedView>

      {/* Stats */}
      <ThemedView style={styles.section}>
        <ThemedText type="subtitle" style={styles.othertitle}>Your Progress</ThemedText>
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <ThemedText type="defaultSemiBold" style={styles.statNumber}>12</ThemedText>
            <ThemedText style={styles.statLabel}>Courses</ThemedText>
          </View>
          <View style={styles.statItem}>
            <ThemedText type="defaultSemiBold" style={styles.statNumber}>8</ThemedText>
            <ThemedText style={styles.statLabel}>Completed</ThemedText>
          </View>
          <View style={styles.statItem}>
            <ThemedText type="defaultSemiBold" style={styles.statNumber}>24</ThemedText>
            <ThemedText style={styles.statLabel}>Hours</ThemedText>
          </View>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
    paddingBottom: 30,
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },

  title: {
    color: '#000000ff',
    marginTop: 4,
    fontSize: 34,
  },

   othertitle: {
    color: '#666',
    marginTop: 4,
    fontSize: 24,
  },
  subtitle: {
    color: '#666',
    marginTop: 4,
    fontSize: 14,
  },
  notificationBtn: {
    padding: 10,
    backgroundColor: '#f0f0f0',
    borderRadius: 20,
  },
  section: {
    margin: 20,
    marginBottom: 0,
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  gridItem: {
    width: '48%',
    height: 120,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  gridText: {
    color: 'white',
    marginTop: 8,
    fontWeight: '600',
    fontSize: 14,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  activityIcon: {
    marginRight: 15,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontWeight: '600',
    color: '#1a1a1a',
    fontSize: 14,
  },
  activityTime: {
    color: '#666',
    fontSize: 12,
    marginTop: 2,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 15,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    color: '#007AFF',
    fontWeight: '700',
  },
  statLabel: {
    color: '#666',
    fontSize: 12,
    marginTop: 4,
  },
});
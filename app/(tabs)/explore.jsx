import { StyleSheet, View, ScrollView, TouchableOpacity, FlatList, Image } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Ionicons } from '@expo/vector-icons';

export default function ExploreScreen() {
  const categories = [
    { id: 1, name: 'Technology', icon: 'laptop', color: '#FF6B6B' },
    { id: 2, name: 'Design', icon: 'brush', color: '#4ECDC4' },
    { id: 3, name: 'Business', icon: 'business', color: '#45B7D1' },
    { id: 4, name: 'Health', icon: 'fitness', color: '#FFBE0B' },
    { id: 5, name: 'Education', icon: 'school', color: '#FF6B6B' },
    { id: 6, name: 'Art', icon: 'color-palette', color: '#4ECDC4' },
  ];

  const featuredContent = [
    {
      id: 1,
      title: 'Advanced React Native',
      category: 'Technology',
      duration: '4 weeks',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face',
    },
    {
      id: 2,
      title: 'UI/UX Masterclass',
      category: 'Design',
      duration: '6 weeks',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face',
    },
    {
      id: 3,
      title: 'Business Strategy',
      category: 'Business',
      duration: '8 weeks',
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face',
    },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Header with Profile Image */}
      <View style={styles.header}>
        <View>
          <ThemedText type="title" style={styles.title}>Explore</ThemedText>
          <ThemedText style={styles.subtitle}>Discover new opportunities</ThemedText>
        </View>
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face' }}
          style={styles.profileImage}
        />
      </View>

      {/* Search Bar */}
      <ThemedView style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#666" />
        <ThemedText style={styles.searchInput}>Search courses and topics...</ThemedText>
      </ThemedView>

      {/* Categories */}
      <ThemedView style={styles.section}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>Categories</ThemedText>
        <View style={styles.categoriesGrid}>
          {categories.map((category) => (
            <TouchableOpacity key={category.id} style={styles.categoryItem}>
              <View style={[styles.categoryIcon, { backgroundColor: category.color }]}>
                <Ionicons name={category.icon} size={24} color="white" />
              </View>
              <ThemedText style={styles.categoryName}>{category.name}</ThemedText>
            </TouchableOpacity>
          ))}
        </View>
      </ThemedView>

      {/* Featured Content */}
      <ThemedView style={styles.section}>
        <View style={styles.sectionHeader}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>Featured Courses</ThemedText>
          <TouchableOpacity>
            <ThemedText style={styles.seeAll}>See all</ThemedText>
          </TouchableOpacity>
        </View>
        
        <FlatList
          data={featuredContent}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.courseCard}>
              <Image
                source={{ uri: item.image }}
                style={styles.courseImage}
              />
              <View style={styles.courseContent}>
                <ThemedText style={styles.courseCategory}>{item.category}</ThemedText>
                <ThemedText type="defaultSemiBold" style={styles.courseTitle}>
                  {item.title}
                </ThemedText>
                <View style={styles.courseMeta}>
                  <ThemedText style={styles.courseDuration}>{item.duration}</ThemedText>
                  <View style={styles.rating}>
                    <Ionicons name="star" size={14} color="#FFD700" />
                    <ThemedText style={styles.ratingText}>{item.rating}</ThemedText>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          )}
        />
      </ThemedView>

      {/* Trending Topics */}
      <ThemedView style={styles.section}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>Trending Topics</ThemedText>
        <View style={styles.topicsContainer}>
          {['AI & ML', 'Web3', 'Remote Work', 'Sustainability', 'No-Code'].map((topic) => (
            <TouchableOpacity key={topic} style={styles.topicTag}>
              <ThemedText style={styles.topicText}>#{topic}</ThemedText>
            </TouchableOpacity>
          ))}
        </View>
      </ThemedView>

      {/* Popular Instructors */}
      <ThemedView style={styles.section}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>Popular Instructors</ThemedText>
        <View style={styles.instructorsContainer}>
          {[1, 2, 3].map((instructor) => (
            <View key={instructor} style={styles.instructorCard}>
              <Image
                source={{ uri: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face' }}
                style={styles.instructorImage}
              />
              <View style={styles.instructorInfo}>
                <ThemedText type="defaultSemiBold" style={styles.instructorName}>John Doe</ThemedText>
                <ThemedText style={styles.instructorSubject}>React Native Expert</ThemedText>
                <View style={styles.instructorStats}>
                  <Ionicons name="star" size={14} color="#FFD700" />
                  <ThemedText style={styles.instructorRating}>4.9</ThemedText>
                  <ThemedText style={styles.instructorStudents}>• 1.2K students</ThemedText>
                </View>
              </View>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
    backgroundColor: 'white',
  },
  title: {
    color: '#1a1a1a',
  },
  subtitle: {
    color: '#4a4a4a',
    marginTop: 4,
  },
  profileImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    margin: 20,
    padding: 15,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    color: '#666',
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
  sectionTitle: {
    color: '#1a1a1a',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  seeAll: {
    color: '#007AFF',
    fontSize: 14,
    fontWeight: '600',
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  categoryItem: {
    width: '48%',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderRadius: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  categoryIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  categoryName: {
    fontWeight: '600',
    color: '#333',
  },
  courseCard: {
    width: 280,
    backgroundColor: 'white',
    borderRadius: 15,
    marginRight: 15,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  courseImage: {
    height: 150,
    width: '100%',
    resizeMode: 'cover',
  },
  courseContent: {
    padding: 15,
  },
  courseCategory: {
    color: '#007AFF',
    fontSize: 12,
    marginBottom: 5,
    fontWeight: '600',
  },
  courseTitle: {
    fontSize: 16,
    marginBottom: 10,
    color: '#1a1a1a',
  },
  courseMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  courseDuration: {
    color: '#666',
    fontSize: 12,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    marginLeft: 4,
    fontSize: 12,
    color: '#666',
  },
  topicsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 10,
  },
  topicTag: {
    backgroundColor: '#e9ecef',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    marginBottom: 10,
  },
  topicText: {
    color: '#495057',
    fontSize: 12,
    fontWeight: '500',
  },
  instructorsContainer: {
    marginTop: 10,
  },
  instructorCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderRadius: 15,
    marginBottom: 10,
  },
  instructorImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 15,
  },
  instructorInfo: {
    flex: 1,
  },
  instructorName: {
    color: '#1a1a1a',
  },
  instructorSubject: {
    color: '#666',
    fontSize: 12,
    marginTop: 2,
  },
  instructorStats: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  instructorRating: {
    marginLeft: 4,
    fontSize: 12,
    color: '#666',
  },
  instructorStudents: {
    marginLeft: 8,
    fontSize: 12,
    color: '#666',
  },
});
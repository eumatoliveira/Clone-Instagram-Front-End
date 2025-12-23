import { View, Text, ScrollView, FlatList, Image, StyleSheet, useColorScheme, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Heart, Send, MessageCircle, Bookmark, MoreHorizontal, Camera } from 'lucide-react-native';
import { Colors } from '../../constants/Colors';
import CustomAvatar from '../../components/CustomAvatar';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const router = useRouter();

  const mockStories = Array.from({ length: 10 }, (_, i) => ({
    id: i.toString(),
    username: i === 0 ? 'Your Story' : `user_${i}`,
    image: `https://i.pravatar.cc/150?u=${i}`,
    hasStory: i !== 0,
    isSeen: i > 5,
  }));

  const mockPosts = Array.from({ length: 5 }, (_, i) => ({
    id: i.toString(),
    user: {
      username: i === 0 ? 'joshua_l' : `user_${i}`,
      avatar: `https://i.pravatar.cc/150?u=${i}`,
      location: i === 0 ? 'Tokyo, Japan' : null,
    },
    image: `https://picsum.photos/id/${i + 50}/400/400`,
    likes: i === 0 ? '44,686 others' : `${Math.floor(Math.random() * 10000)} others`,
    caption: i === 0 ? 'The game in Japan was amazing and I want to share some photos' : `This is post number ${i + 1}`,
    commentCount: Math.floor(Math.random() * 100),
    timeAgo: '2 hours ago',
    carousel: i === 0,
  }));

  const renderStory = ({ item, index }) => (
    <View style={styles.storyItem}>
      {index === 0 ? (
        <View>
          <CustomAvatar uri={item.image} size={64} />
          <View style={[styles.addButton, { backgroundColor: Colors.primary }]}>
            <Text style={styles.addText}>+</Text>
          </View>
        </View>
      ) : (
        <CustomAvatar uri={item.image} size={64} hasStory={item.hasStory} isSeen={item.isSeen} />
      )}
      <Text style={[styles.storyUsername, { color: isDark ? Colors.textDark : Colors.textGray }]}>
        {item.username}
      </Text>
    </View>
  );

  return (
    <SafeAreaView 
      style={[styles.container, { backgroundColor: isDark ? Colors.backgroundDark : Colors.backgroundLight }]}
      edges={['top']}
    >
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: isDark ? Colors.borderDark : Colors.borderLight }]}>
        <Camera size={28} color={isDark ? Colors.textDark : Colors.textLight} />
        <Text style={[styles.logo, { color: isDark ? Colors.textDark : Colors.textLight }]}>Instagram</Text>
        <View style={styles.headerIcons}>
          <Heart size={26} color={isDark ? Colors.textDark : Colors.textLight} />
          <TouchableOpacity style={styles.badgeContainer} onPress={() => router.push('/direct')}>
             <MessageCircle size={26} color={isDark ? Colors.textDark : Colors.textLight} style={{ marginLeft: 20 }} />
             <View style={styles.badge}><Text style={styles.badgeText}>2</Text></View>
          </TouchableOpacity>
        </View>
      </View>

      {/* Content */}
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Stories */}
        <View style={[styles.storiesContainer, { borderBottomColor: isDark ? Colors.borderDark : Colors.borderLight }]}>
          <FlatList
            horizontal
            data={mockStories}
            renderItem={renderStory}
            keyExtractor={(item) => item.id}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.storiesList}
          />
        </View>

        {/* Feed */}
        <View>
          {mockPosts.map((item) => (
            <View key={item.id} style={styles.post}>
              {/* Header */}
              <View style={styles.postHeader}>
                <View style={styles.postUserInfo}>
                  <CustomAvatar uri={item.user.avatar} size={32} />
                  <View style={styles.postUserText}>
                    <Text style={[styles.postUsername, { color: isDark ? Colors.textDark : Colors.textLight }]}>
                      {item.user.username}
                    </Text>
                    {item.user.location && (
                      <Text style={[styles.postLocation, { color: Colors.textGray }]}>{item.user.location}</Text>
                    )}
                  </View>
                </View>
                <MoreHorizontal size={24} color={isDark ? Colors.textDark : Colors.textLight} />
              </View>

              {/* Image */}
              <View style={styles.postImageContainer}>
                <Image source={{ uri: item.image }} style={styles.postImage} />
                {item.carousel && (
                  <View style={styles.carouselIndicator}>
                    <Text style={styles.carouselText}>1/3</Text>
                  </View>
                )}
              </View>

              {/* Actions */}
              <View style={styles.postActions}>
                <View style={styles.postActionsLeft}>
                  <Heart size={26} color={isDark ? Colors.textDark : Colors.textLight} />
                  <MessageCircle size={26} color={isDark ? Colors.textDark : Colors.textLight} style={{ marginLeft: 16 }} />
                  <Send size={26} color={isDark ? Colors.textDark : Colors.textLight} style={{ marginLeft: 16 }} />
                </View>
                <Bookmark size={26} color={isDark ? Colors.textDark : Colors.textLight} />
              </View>

              {/* Caption */}
              <View style={styles.postCaption}>
                <Text style={[styles.postLikes, { color: isDark ? Colors.textDark : Colors.textLight }]}>
                  Liked by <Text style={styles.bold}>craig_love</Text> and <Text style={styles.bold}>{item.likes}</Text>
                </Text>
                <Text style={[styles.postCaptionText, { color: isDark ? Colors.textDark : Colors.textLight }]}>
                  <Text style={styles.bold}>{item.user.username}</Text> {item.caption}
                </Text>
                {item.commentCount > 0 && (
                  <Text style={[styles.postComments, { color: Colors.textGray }]}>
                    View all {item.commentCount} comments
                  </Text>
                )}
                <View style={styles.addComment}>
                   <CustomAvatar uri="https://i.pravatar.cc/150?u=me" size={24} />
                   <Text style={[styles.addCommentText, { color: Colors.textGray }]}>Add a comment...</Text>
                </View>
                <Text style={[styles.postTime, { color: Colors.textGray }]}>{item.timeAgo.toUpperCase()}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  logo: {
    fontSize: 24,
    fontWeight: 'bold',
    fontStyle: 'italic',
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  badgeContainer: {
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#FF3B30',
    borderRadius: 10,
    width: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  storiesContainer: {
    paddingVertical: 12,
  },
  storiesList: {
    paddingHorizontal: 12,
  },
  storyItem: {
    alignItems: 'center',
    marginRight: 16,
    position: 'relative',
  },
  storyUsername: {
    fontSize: 11,
    marginTop: 4,
  },
  addButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  addText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  post: {
    marginBottom: 16,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  postUserInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  postUserText: {
    marginLeft: 10,
  },
  postUsername: {
    fontWeight: 'bold',
    fontSize: 13,
  },
  postLocation: {
    fontSize: 11,
  },
  postImageContainer: {
    width: '100%',
    aspectRatio: 1,
    position: 'relative',
  },
  postImage: {
    width: '100%',
    height: '100%',
  },
  carouselIndicator: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  carouselText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  postActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  postActionsLeft: {
    flexDirection: 'row',
  },
  postCaption: {
    paddingHorizontal: 12,
  },
  postLikes: {
    fontWeight: 'bold',
    fontSize: 13,
    marginBottom: 6,
  },
  postCaptionText: {
    fontSize: 13,
    lineHeight: 18,
  },
  bold: {
    fontWeight: 'bold',
  },
  postComments: {
    fontSize: 13,
    marginTop: 6,
  },
  addComment: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  addCommentText: {
     fontSize: 13,
     marginLeft: 8,
  },
  postTime: {
    fontSize: 11,
    marginTop: 8,
  },
});

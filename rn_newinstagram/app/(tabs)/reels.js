import { View, Text, FlatList, StyleSheet, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Heart, MessageCircle, Send } from 'lucide-react-native';
import { Colors } from '../../constants/Colors';
import CustomAvatar from '../../components/CustomAvatar';

const { height } = Dimensions.get('window');

export default function ReelsScreen() {
  const mockReels = Array.from({ length: 5 }, (_, i) => ({
    id: i.toString(),
    user: {
      username: `creator_${i}`,
      avatar: `https://i.pravatar.cc/150?u=reel${i}`,
    },
    caption: `This is a reel description #flutter #ui`,
    likes: '1.2k',
    comments: '45',
  }));

  const renderReel = ({ item }) => (
    <View style={styles.reelContainer}>
      <View style={styles.reelPlaceholder}>
        <Text style={styles.playIcon}>▶</Text>
      </View>

      <View style={styles.reelOverlay}>
        <View style={styles.reelInfo}>
          <View style={styles.reelUser}>
            <CustomAvatar uri={item.user.avatar} size={32} />
            <Text style={styles.reelUsername}>{item.user.username}</Text>
            <View style={styles.followButton}>
              <Text style={styles.followText}>Follow</Text>
            </View>
          </View>
          <Text style={styles.reelCaption}>{item.caption}</Text>
          <View style={styles.musicTag}>
             <Text style={styles.musicText}>♫ Original Audio - {item.user.username}</Text>
          </View>
        </View>

        <View style={styles.reelActions}>
          <View style={styles.actionItem}>
            <Heart size={30} color="#fff" />
            <Text style={styles.actionText}>{item.likes}</Text>
          </View>
          <View style={styles.actionItem}>
            <MessageCircle size={30} color="#fff" />
            <Text style={styles.actionText}>{item.comments}</Text>
          </View>
          <View style={styles.actionItem}>
            <Send size={30} color="#fff" />
          </View>
          <View style={styles.actionItem}>
             <View style={styles.audioCover}>
                <CustomAvatar uri={item.user.avatar} size={24} />
             </View>
          </View>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={[]} >
      <FlatList
        data={mockReels}
        keyExtractor={(item) => item.id}
        renderItem={renderReel}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        snapToInterval={height}
        decelerationRate="fast"
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  reelContainer: {
    height: height,
    justifyContent: 'center',
    alignItems: 'center',
  },
  reelPlaceholder: {
    flex: 1,
    width: '100%',
    backgroundColor: '#111',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playIcon: {
    fontSize: 64,
    color: '#fff',
  },
  reelOverlay: {
    position: 'absolute',
    bottom: 80, // Adjust for tab bar
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingHorizontal: 12,
    paddingBottom: 20,
  },
  reelInfo: {
    flex: 1,
    paddingRight: 40,
  },
  reelUser: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  reelUsername: {
    color: '#fff',
    fontWeight: 'bold',
    marginLeft: 8,
  },
  followButton: {
    marginLeft: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: '#fff',
    borderRadius: 4,
  },
  followText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  reelCaption: {
    color: '#fff',
    fontSize: 14,
    marginBottom: 8,
  },
  musicTag: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  musicText: {
    color: '#fff',
    fontSize: 13,
  },
  reelActions: {
    alignItems: 'center',
    paddingBottom: 4,
  },
  actionItem: {
    alignItems: 'center',
    marginBottom: 16,
  },
  actionText: {
    color: '#fff',
    fontSize: 13,
    marginTop: 4,
    fontWeight: '500',
  },
  audioCover: {
    borderWidth: 2,
    borderColor: '#fff',
    borderRadius: 6,
    padding: 2,
  },
});

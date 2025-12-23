import { View, Text, TextInput, FlatList, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Video, PenSquare, Search, Camera, ChevronDown } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { Colors } from '../../constants/Colors';
import CustomAvatar from '../../components/CustomAvatar';
import { useColorScheme } from 'react-native';

export default function DirectScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const router = useRouter();

  const mockUsers = [
    { id: '1', name: 'iconnet.plniconplus', message: 'Sent 23h ago', avatar: 'https://i.pravatar.cc/150?u=1' },
    { id: '2', name: 'Shani Indira', message: 'Sent on Tuesday', avatar: 'https://i.pravatar.cc/150?u=2', hasStory: true },
    { id: '3', name: 'Cindy Yuvia', message: 'HAHAHAHAHAHAHA SO GOOD!!', avatar: 'https://i.pravatar.cc/150?u=3', isPinned: true, isUnread: true },
    { id: '4', name: 'dhanikausdp', message: 'Seen on Monday', avatar: 'https://i.pravatar.cc/150?u=4' },
    { id: '5', name: 'antara.suara', message: 'Seen Last Week', avatar: 'https://i.pravatar.cc/150?u=5' },
    { id: '6', name: 'Kurniawan', message: 'shared a link', avatar: 'https://i.pravatar.cc/150?u=6' },
  ];

  const pinnedChats = mockUsers.filter(u => u.isPinned);
  const allChats = mockUsers;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: isDark ? Colors.backgroundDark : Colors.backgroundLight }]} edges={['top']}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: isDark ? Colors.borderDark : Colors.borderLight }]}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => router.back()}>
            <ArrowLeft size={28} color={isDark ? Colors.textDark : Colors.textLight} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: isDark ? Colors.textDark : Colors.textLight }]}>dhimasishlah</Text>
          <ChevronDown size={16} color={isDark ? Colors.textDark : Colors.textLight} style={{ marginLeft: 4 }} />
        </View>
        <View style={styles.headerRight}>
          <Video size={28} color={isDark ? Colors.textDark : Colors.textLight} />
          <PenSquare size={26} color={isDark ? Colors.textDark : Colors.textLight} style={{ marginLeft: 20 }} />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Tabs */}
        <View style={styles.tabs}>
           <View style={[styles.tab, styles.activeTab]}>
             <Text style={[styles.tabText, { color: isDark ? Colors.textDark : Colors.textLight, fontWeight: 'bold' }]}>Chat</Text>
           </View>
           <View style={styles.tab}>
             <Text style={[styles.tabText, { color: Colors.textGray }]}>Calls</Text>
           </View>
           <View style={styles.tab}>
             <Text style={[styles.tabText, { color: Colors.textGray }]}>Request</Text>
           </View>
        </View>

        {/* Search */}
        <View style={styles.searchContainer}>
          <View style={[styles.searchBar, { backgroundColor: isDark ? '#262626' : '#efefef' }]}>
            <Search size={18} color="#8e8e8e" />
            <TextInput 
              placeholder="Search" 
              placeholderTextColor="#8e8e8e"
              style={[styles.searchInput, { color: isDark ? Colors.textDark : Colors.textLight }]}
            />
          </View>
        </View>
        
        {/* Pinned Chats */}
        {pinnedChats.length > 0 && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: isDark ? Colors.textDark : Colors.textLight }]}>Pinned Chat</Text>
            {pinnedChats.map(item => (
              <View key={`pinned-${item.id}`} style={styles.chatItem}>
                <CustomAvatar uri={item.avatar} size={56} hasStory={item.hasStory} />
                <View style={styles.chatInfo}>
                  <Text style={[styles.chatName, { color: isDark ? Colors.textDark : Colors.textLight }]}>{item.name}</Text>
                  <Text style={[styles.chatMessage, { color: item.isUnread ? (isDark ? Colors.textDark : Colors.textLight) : Colors.textGray, fontWeight: item.isUnread ? 'bold' : 'normal' }]}>
                    {item.message}
                  </Text>
                </View>
                {item.isUnread && <View style={styles.unreadDot} />}
                <Camera size={24} color={Colors.textGray} style={{ marginLeft: 16 }} />
              </View>
            ))}
          </View>
        )}

        {/* All Chats */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: isDark ? Colors.textDark : Colors.textLight }]}>All Chat</Text>
          {allChats.map(item => (
            <View key={item.id} style={styles.chatItem}>
              <CustomAvatar uri={item.avatar} size={56} hasStory={item.hasStory} />
              <View style={styles.chatInfo}>
                <Text style={[styles.chatName, { color: isDark ? Colors.textDark : Colors.textLight }]}>{item.name}</Text>
                <Text style={[styles.chatMessage, { color: Colors.textGray }]}>{item.message}</Text>
              </View>
              {item.isUnread && <View style={styles.unreadDot} />}
              <Camera size={24} color={Colors.textGray} style={{ marginLeft: 16 }} />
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
    paddingVertical: 12,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 20,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tabs: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginTop: 8,
  },
  tab: {
    marginRight: 24,
    paddingVertical: 8,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: Colors.textLight, // Should be dyanmic ideally but reusing light constant for black
  },
  tabText: {
    fontSize: 16,
  },
  searchContainer: {
    paddingHorizontal: 16,
    marginVertical: 12,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
  },
  searchInput: {
    marginLeft: 10,
    fontSize: 16,
    flex: 1,
  },
  section: {
    marginTop: 8,
  },
  sectionTitle: {
    marginLeft: 16,
    marginBottom: 12,
    fontSize: 14,
    fontWeight: '600',
  },
  chatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  chatInfo: {
    flex: 1,
    marginLeft: 16,
  },
  chatName: {
    fontSize: 14,
    marginBottom: 2,
  },
  chatMessage: {
    fontSize: 13,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#0099ff',
    marginLeft: 8,
  },
});

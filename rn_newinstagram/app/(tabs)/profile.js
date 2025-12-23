import { View, Text, ScrollView, FlatList, Image, StyleSheet, useColorScheme, Dimensions, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PlusSquare, Menu, Grid3x3, User as UserIcon, UserPlus, ChevronDown, Plus, Lock } from 'lucide-react-native';
import { Colors } from '../../constants/Colors';
import CustomAvatar from '../../components/CustomAvatar';
import { useState } from 'react';

const { width } = Dimensions.get('window');
const imageSize = (width - 2) / 3;

export default function ProfileScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [activeTab, setActiveTab] = useState('grid');

  const mockPosts = Array.from({ length: 12 }, (_, i) => ({
    id: i.toString(),
    uri: `https://picsum.photos/id/${i + 50}/200/200`,
  }));

  return (
    <SafeAreaView 
      style={[styles.container, { backgroundColor: isDark ? Colors.backgroundDark : Colors.backgroundLight }]}
      edges={['top']}
    >
      <View style={[styles.header, { borderBottomColor: isDark ? Colors.borderDark : Colors.borderLight }]}>
        <View style={styles.headerLeft}>
           <Lock size={16} color={isDark ? Colors.textDark : Colors.textLight} style={{ marginRight: 6 }} />
           <Text style={[styles.username, { color: isDark ? Colors.textDark : Colors.textLight }]}>
             jacob_w
           </Text>
           <ChevronDown size={20} color={isDark ? Colors.textDark : Colors.textLight} />
        </View>
        <View style={styles.headerIcons}>
          <PlusSquare size={26} color={isDark ? Colors.textDark : Colors.textLight} />
          <Menu size={26} color={isDark ? Colors.textDark : Colors.textLight} style={{ marginLeft: 20 }} />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.profileInfo}>
          <View style={styles.profileHeader}>
            <View style={styles.avatarContainer}>
              <CustomAvatar uri="https://i.pravatar.cc/150?u=me" size={86} hasStory={true} />
              <View style={styles.addStoryBadge}>
                  <Text style={styles.addStoryText}>+</Text>
              </View>
            </View>
            
            <View style={styles.stats}>
              <View style={styles.statItem}>
                <Text style={[styles.statNumber, { color: isDark ? Colors.textDark : Colors.textLight }]}>54</Text>
                <Text style={[styles.statLabel, { color: isDark ? Colors.textDark : Colors.textLight }]}>Posts</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={[styles.statNumber, { color: isDark ? Colors.textDark : Colors.textLight }]}>834</Text>
                <Text style={[styles.statLabel, { color: isDark ? Colors.textDark : Colors.textLight }]}>Followers</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={[styles.statNumber, { color: isDark ? Colors.textDark : Colors.textLight }]}>162</Text>
                <Text style={[styles.statLabel, { color: isDark ? Colors.textDark : Colors.textLight }]}>Following</Text>
              </View>
            </View>
          </View>

          <View style={styles.bio}>
            <Text style={[styles.bioName, { color: isDark ? Colors.textDark : Colors.textLight }]}>Jacob West</Text>
            <Text style={[styles.bioText, { color: isDark ? Colors.textDark : Colors.textLight }]}>
              Digital goodies designer @pixsellz{'\n'}
              Everything is designed.
            </Text>
          </View>

          <View style={styles.actions}>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: isDark ? Colors.surfaceDark : '#efefef' }]}>
              <Text style={[styles.actionText, { color: isDark ? Colors.textDark : Colors.textLight }]}>
                Edit profile
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: isDark ? Colors.surfaceDark : '#efefef' }]}>
              <Text style={[styles.actionText, { color: isDark ? Colors.textDark : Colors.textLight }]}>
                Share profile
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.iconButton, { backgroundColor: isDark ? Colors.surfaceDark : '#efefef' }]}>
              <UserPlus size={20} color={isDark ? Colors.textDark : Colors.textLight} />
            </TouchableOpacity>
          </View>
          
          {/* Highlights */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.highlights}>
            <View style={styles.highlightItem}>
                 <View style={[styles.highlightCircle, { borderColor: isDark ? '#262626' : '#dbdbdb' }]}>
                    <Plus size={30} color={isDark ? Colors.textDark : Colors.textLight} />
                 </View>
                 <Text style={[styles.highlightLabel, { color: isDark ? Colors.textDark : Colors.textLight }]}>New</Text>
            </View>
            {['Friends', 'Sport', 'Design'].map((label, i) => (
               <View key={i} style={styles.highlightItem}>
                 <View style={[styles.highlightCircle, { borderColor: isDark ? '#262626' : '#dbdbdb', backgroundColor: isDark? '#000' : '#fff' }]}>
                    <Image source={{ uri: `https://picsum.photos/id/${i+100}/100` }} style={styles.highlightImage} />
                 </View>
                 <Text style={[styles.highlightLabel, { color: isDark ? Colors.textDark : Colors.textLight }]}>{label}</Text>
               </View>
            ))}
          </ScrollView>
        </View>

        <View style={[styles.tabs, { borderBottomColor: isDark ? Colors.borderDark : Colors.borderLight }]}>
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'grid' && { borderBottomColor: isDark ? Colors.textDark : Colors.textLight }]}
            onPress={() => setActiveTab('grid')}
          >
            <Grid3x3 size={24} color={activeTab === 'grid' ? (isDark ? Colors.textDark : Colors.textLight) : Colors.textGray} />
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'tagged' && { borderBottomColor: isDark ? Colors.textDark : Colors.textLight }]}
            onPress={() => setActiveTab('tagged')}
          >
            <UserIcon size={24} color={activeTab === 'tagged' ? (isDark ? Colors.textDark : Colors.textLight) : Colors.textGray} />
          </TouchableOpacity>
        </View>

        <View style={styles.grid}>
          {mockPosts.map((post) => (
            <Image key={post.id} source={{ uri: post.uri }} style={styles.gridImage} />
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
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  username: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  headerIcons: {
    flexDirection: 'row',
  },
  profileInfo: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatarContainer: {
     marginRight: 20,
     position: 'relative',
  },
  addStoryBadge: {
     position: 'absolute',
     bottom: 0,
     right: 0,
     backgroundColor: '#0099ff',
     borderRadius: 15,
     width: 24,
     height: 24,
     justifyContent: 'center',
     alignItems: 'center',
     borderWidth: 2,
     borderColor: '#fff',
  },
  addStoryText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    marginTop: -2,
  },
  stats: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingRight: 12,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 13,
  },
  bio: {
    marginBottom: 16,
  },
  bioName: {
    fontWeight: 'bold',
    fontSize: 13,
  },
  bioCategory: {
    color: '#8e8e8e',
    fontSize: 13,
    marginVertical: 1,
  },
  bioText: {
    fontSize: 13,
    lineHeight: 18,
  },
  bioLink: {
    fontSize: 13,
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 16,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 7,
    borderRadius: 8,
    alignItems: 'center',
  },
  iconButton: {
    width: 34,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionText: {
    fontWeight: '600',
    fontSize: 13,
  },
  highlights: {
    marginBottom: 16,
    flexGrow: 0,
  },
  highlightItem: {
    alignItems: 'center',
    marginRight: 16,
  },
  highlightCircle: {
     width: 64,
     height: 64,
     borderRadius: 32,
     borderWidth: 1,
     padding: 2,
     justifyContent: 'center',
     alignItems: 'center',
     marginBottom: 4,
  },
  highlightImage: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  highlightLabel: {
    fontSize: 11,
  },
  tabs: {
    flexDirection: 'row',
    borderBottomWidth: 0.5, // Only bottom border
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderBottomWidth: 1, // Active indicator
    borderBottomColor: 'transparent',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: '100%',
  },
  gridImage: {
    width: `${100/3}%`,
    aspectRatio: 1,
    borderWidth: 0.5,
    borderColor: '#fff',
  },
});

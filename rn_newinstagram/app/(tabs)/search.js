import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, FlatList, Image, StyleSheet, useColorScheme, Dimensions, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search as SearchIcon, Play } from 'lucide-react-native';
import { Colors } from '../../constants/Colors';

const { width } = Dimensions.get('window');
const imageSize = (width - 4) / 3;
const igtvCardWidth = (width - 48) / 2;

export default function SearchScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All' },
    { id: 'igtv', label: 'IGTV' },
    { id: 'shop', label: 'Shop' },
    { id: 'animals', label: 'Animals' },
    { id: 'architecture', label: 'Architecture' },
    { id: 'travel', label: 'Travel' },
  ];

  const igtvVideos = [
    { id: '1', title: 'Drone over Cali', subtitle: 'You ready?', thumbnail: 'https://picsum.photos/id/10/300/400', views: '1.2M' },
    { id: '2', title: 'Interface design', subtitle: 'Bui Huu #ux #productdesign', thumbnail: 'https://picsum.photos/id/20/300/400', views: '800K' },
  ];

  const mockImages = Array.from({ length: 30 }, (_, i) => ({
    id: i.toString(),
    uri: `https://picsum.photos/id/${i + 100}/300/300`,
    type: i % 5 === 0 ? 'video' : 'image', // Some items are videos
  }));

  const renderIGTV = () => (
    <View style={styles.igtvSection}>
      <Text style={[styles.sectionTitle, { color: isDark ? Colors.textDark : Colors.textLight }]}>IGTV videos for you</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.igtvScroll}>
        {igtvVideos.map((video) => (
          <TouchableOpacity key={video.id} style={styles.igtvCard}>
            <Image source={{ uri: video.thumbnail }} style={styles.igtvThumbnail} />
            <View style={styles.igtvOverlay}>
              <Play size={16} color="#fff" fill="#fff" />
              <Text style={styles.igtvHashtag}>{video.subtitle}</Text>
            </View>
            <Text style={[styles.igtvTitle, { color: isDark ? Colors.textDark : Colors.textLight }]}>{video.title}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  const renderGrid = () => (
    <View style={styles.grid}>
      {mockImages.map((item) => (
        <TouchableOpacity key={item.id} style={styles.gridItem}>
          <Image source={{ uri: item.uri }} style={styles.gridImage} />
          {item.type === 'video' && (
            <View style={styles.videoIndicator}>
              <Play size={14} color="#fff" fill="#fff" />
            </View>
          )}
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <SafeAreaView 
      style={[styles.container, { backgroundColor: isDark ? Colors.backgroundDark : Colors.backgroundLight }]}
      edges={['top']}
    >
      {/* Search Bar */}
      <View style={[styles.searchBar, { backgroundColor: isDark ? Colors.surfaceDark : '#f0f0f0' }]}>
        <SearchIcon size={18} color={Colors.textGray} />
        <TextInput
          placeholder="Search"
          placeholderTextColor={Colors.textGray}
          value={searchQuery}
          onChangeText={setSearchQuery}
          style={[styles.searchInput, { color: isDark ? Colors.textDark : Colors.textLight }]}
        />
      </View>

      {/* Category Pills */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false} 
        style={styles.categoryBar}
        contentContainerStyle={styles.categoryBarContent}
      >
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            onPress={() => setActiveCategory(cat.id)}
            style={[
              styles.categoryPill,
              {
                backgroundColor: activeCategory === cat.id 
                  ? (isDark ? '#fff' : '#000')
                  : (isDark ? '#262626' : '#efefef'),
              },
            ]}
          >
            <Text
              style={[
                styles.categoryText,
                {
                  color: activeCategory === cat.id
                    ? (isDark ? '#000' : '#fff')
                    : (isDark ? Colors.textDark : Colors.textLight),
                },
              ]}
            >
              {cat.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Content */}
      <ScrollView showsVerticalScrollIndicator={false}>
        {activeCategory === 'igtv' && renderIGTV()}
        {activeCategory === 'all' && (
          <>
            {renderIGTV()}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: isDark ? Colors.textDark : Colors.textLight }]}>Just for you</Text>
              {renderGrid()}
            </View>
          </>
        )}
        {activeCategory !== 'all' && activeCategory !== 'igtv' && renderGrid()}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 8,
    borderRadius: 10,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 15,
  },
  categoryBar: {
    maxHeight: 50,
    marginBottom: 12,
  },
  categoryBarContent: {
    paddingHorizontal: 16,
    gap: 8,
  },
  categoryPill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  categoryText: {
    fontSize: 13,
    fontWeight: '600',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
    paddingHorizontal: 16,
  },
  igtvSection: {
    marginBottom: 24,
  },
  igtvScroll: {
    paddingLeft: 16,
  },
  igtvCard: {
    marginRight: 16,
    width: igtvCardWidth,
  },
  igtvThumbnail: {
    width: igtvCardWidth,
    height: igtvCardWidth * 1.4,
    borderRadius: 8,
    marginBottom: 8,
  },
  igtvOverlay: {
    position: 'absolute',
    bottom: 60,
    left: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  igtvHashtag: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '600',
  },
  igtvTitle: {
    fontSize: 13,
    fontWeight: '600',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 1,
  },
  gridItem: {
    position: 'relative',
  },
  gridImage: {
    width: imageSize,
    height: imageSize,
    margin: 0.5,
  },
  videoIndicator: {
    position: 'absolute',
    top: 8,
    right: 8,
  },
});

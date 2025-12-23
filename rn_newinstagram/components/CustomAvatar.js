import { View, Image, StyleSheet } from 'react-native';
import { useColorScheme } from 'react-native';
import { Colors } from '../constants/Colors';

export default function CustomAvatar({ uri, size = 36, hasStory = false, isSeen = false }) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <View style={[
      styles.container,
      { 
        width: size + (hasStory ? 6 : 0), 
        height: size + (hasStory ? 6 : 0),
      },
      hasStory && (isSeen ? styles.seenStory : styles.activeStory),
    ]}>
      <View style={[
        styles.innerContainer,
        { 
          width: size, 
          height: size,
          borderColor: isDark ? Colors.backgroundDark : Colors.backgroundLight,
        },
        hasStory && styles.innerBorder,
      ]}>
        <Image 
          source={{ uri }} 
          style={[styles.avatar, { width: size, height: size }]} 
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 100,
  },
  activeStory: {
    borderWidth: 3,
    borderColor: Colors.primary,
    background: `linear-gradient(45deg, #f09433 0%,#e6683c 25%,#dc2743 50%,#cc2366 75%,#bc1888 100%)`,
  },
  seenStory: {
    borderWidth: 3,
    borderColor: Colors.textGray,
  },
  innerContainer: {
    borderRadius: 100,
    overflow: 'hidden',
  },
  innerBorder: {
    borderWidth: 2,
  },
  avatar: {
    borderRadius: 100,
  },
});

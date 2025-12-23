import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { X, Zap, RefreshCw, ChevronDown, ChevronRight, Type, Smile, Music, Plus, MoreHorizontal } from 'lucide-react-native';
import { Colors } from '../../constants/Colors';
import CustomAvatar from '../../components/CustomAvatar';

const { width, height } = Dimensions.get('window');

export default function CreateScreen() {
  const [step, setStep] = useState('camera'); // 'camera', 'preview'
  const [menuExpanded, setMenuExpanded] = useState(false);
  const [capturedImage, setCapturedImage] = useState(null);

  const modes = [
    { id: 'criar', label: 'Criar', icon: Type },
    { id: 'boomerang', label: 'Boomerang', icon: RefreshCw },
    { id: 'layout', label: 'Layout', icon: null },
    { id: 'maos', label: 'Mãos livres', icon: null },
    { id: 'duplo', label: 'Duplo', icon: null },
    { id: 'fechar', label: 'Fechar', icon: ChevronDown },
  ];

  const handleCapture = () => {
    // Mock capture - in real app this would use camera
    setCapturedImage('https://picsum.photos/id/237/400/600');
    setStep('preview');
  };

  const handleShare = (destination) => {
    console.log(`Sharing to: ${destination}`);
    // Reset
    setCapturedImage(null);
    setStep('camera');
  };

  if (step === 'preview') {
    return (
      <SafeAreaView style={styles.container} edges={[]}>
        <View style={styles.previewContainer}>
          {/* Preview Image */}
          <Image source={{ uri: capturedImage }} style={styles.previewImage} />

          {/* Top Toolbar */}
          <View style={styles.previewTopBar}>
            <TouchableOpacity onPress={() => setStep('camera')}>
              <X size={28} color="#fff" />
            </TouchableOpacity>
            <View style={styles.previewTools}>
              <TouchableOpacity style={styles.toolButton}>
                <Type size={24} color="#fff" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.toolButton}>
                <Smile size={24} color="#fff" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.toolButton}>
                <Music size={24} color="#fff" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.toolButton}>
                <Plus size={24} color="#fff" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.toolButton}>
                <MoreHorizontal size={24} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Bottom Share Options */}
          <View style={styles.shareButtons}>
            <TouchableOpacity style={styles.shareButton} onPress={() => handleShare('story')}>
              <CustomAvatar uri="https://i.pravatar.cc/150?u=me" size={36} />
              <Text style={styles.shareText}>Seu story</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.shareButtonGreen} onPress={() => handleShare('close_friends')}>
              <View style={styles.closeFriendsIcon}>
                <Text style={styles.closeFriendsIconText}>★</Text>
              </View>
              <Text style={styles.shareTextGreen}>Amigos Próximos</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.sendButton}>
              <ChevronRight size={32} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  // Camera view
  return (
    <SafeAreaView style={styles.container} edges={[]}>
      <View style={styles.cameraContainer}>
        {/* Mock Camera Preview */}
        <View style={styles.cameraFeed} />

        {/* Top Bar */}
        <View style={styles.topBar}>
          <TouchableOpacity>
            <X size={28} color="#fff" />
          </TouchableOpacity>
          <View style={styles.topActions}>
            <TouchableOpacity style={styles.topButton}>
              <Zap size={24} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.topButton}>
              <RefreshCw size={24} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Left Sidebar */}
        <View style={styles.leftSidebar}>
          <TouchableOpacity 
            onPress={() => setMenuExpanded(!menuExpanded)}
            style={styles.modeButton}
          >
            <Type size={20} color="#fff" />
            <Text style={styles.modeText}>Criar</Text>
          </TouchableOpacity>

          {!menuExpanded && (
            <>
              <TouchableOpacity style={styles.modeButton}>
                <RefreshCw size={20} color="#fff" />
                <Text style={styles.modeText}>Boomerang</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modeButton}>
                <View style={styles.layoutIcon} />
                <Text style={styles.modeText}>Layout</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modeButton} onPress={() => setMenuExpanded(true)}>
                <ChevronDown size={20} color="#fff" />
              </TouchableOpacity>
            </>
          )}

          {menuExpanded && modes.map((mode) => (
            <TouchableOpacity 
              key={mode.id}
              style={styles.modeButton}
              onPress={() => mode.id === 'fechar' && setMenuExpanded(false)}
            >
              {mode.icon && <mode.icon size={20} color="#fff" />}
              <Text style={styles.modeText}>{mode.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Bottom Controls */}
        <View style={styles.bottomControls}>
          <View style={styles.recentStories}>
            <CustomAvatar uri="https://i.pravatar.cc/150?u=user1" size={36} />
            <CustomAvatar uri="https://i.pravatar.cc/150?u=user2" size={36} />
          </View>

          <TouchableOpacity style={styles.captureButton} onPress={handleCapture}>
            <View style={styles.captureButtonInner} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.effectsButton}>
            <Text style={styles.effectsText}>★</Text>
          </TouchableOpacity>
        </View>

        {/* Bottom Tabs */}
        <View style={styles.bottomTabs}>
          <Text style={styles.tab}>PUBLICAÇÃO</Text>
          <Text style={[styles.tab, styles.tabActive]}>STORY</Text>
          <Text style={styles.tab}>REEL</Text>
          <Text style={styles.tab}>AO VIVO</Text>
          <TouchableOpacity>
            <RefreshCw size={16} color="#888" />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  cameraContainer: {
    flex: 1,
    position: 'relative',
  },
  cameraFeed: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#1a1a1a',
  },
  topBar: {
    position: 'absolute',
    top: 20,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    zIndex: 10,
  },
  topActions: {
    flexDirection: 'row',
    gap: 20,
  },
  topButton: {
    padding: 8,
  },
  leftSidebar: {
    position: 'absolute',
    left: 20,
    top: height * 0.25,
    gap: 20,
    zIndex: 10,
  },
  modeButton: {
    alignItems: 'center',
    gap: 4,
  },
  modeText: {
    color: '#fff',
    fontSize: 11,
  },
  layoutIcon: {
    width: 20,
    height: 20,
    borderWidth: 1,
    borderColor: '#fff',
  },
  bottomControls: {
    position: 'absolute',
    bottom: 100,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  recentStories: {
    flexDirection: 'row',
    gap: 10,
  },
  captureButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 6,
    borderColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureButtonInner: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#fff',
  },
  effectsButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
  },
  effectsText: {
    color: '#fff',
    fontSize: 20,
  },
  bottomTabs: {
    position: 'absolute',
    bottom: 30,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
  },
  tab: {
    color: '#666',
    fontSize: 11,
    fontWeight: '600',
  },
  tabActive: {
    color: '#fff',
  },
  // Preview styles
  previewContainer: {
    flex: 1,
    backgroundColor: '#000',
  },
  previewImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  previewTopBar: {
    position: 'absolute',
    top: 20,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  previewTools: {
    flexDirection: 'row',
    gap: 16,
  },
  toolButton: {
    padding: 4,
  },
  shareButtons: {
    position: 'absolute',
    bottom: 30,
    left: 20,
    right: 20,
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  shareButton: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.3)',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 24,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  shareText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  shareButtonGreen: {
    flex: 1,
    backgroundColor: 'rgba(76,175,80,0.9)',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 24,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  closeFriendsIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeFriendsIconText: {
    color: '#4CAF50',
    fontSize: 16,
    fontWeight: 'bold',
  },
  shareTextGreen: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  sendButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

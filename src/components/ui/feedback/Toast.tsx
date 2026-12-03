import { StyleSheet, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

interface ToastProps {
  message: string | null
  kind?: 'success' | 'error' | 'info'
}

export function Toast({ message, kind = 'info' }: ToastProps) {
  const insets = useSafeAreaInsets()

  if (!message) return null

  return (
    <View
      pointerEvents="none"
      style={[
        styles.container,
        { bottom: Math.max(insets.bottom, 20) + 12 },
      ]}
    >
      <View
        style={[
          styles.toast,
          kind === 'success' && styles.success,
          kind === 'error' && styles.error,
        ]}
      >
        <Text style={styles.message}>{message}</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 20,
    right: 20,
    alignItems: 'center',
    zIndex: 9999,
    elevation: 20,
  },
  toast: {
    maxWidth: '100%',
    paddingHorizontal: 18,
    paddingVertical: 13,
    borderRadius: 14,
    backgroundColor: '#263238',
  },
  success: {
    backgroundColor: '#1f7a4d',
  },
  error: {
    backgroundColor: '#c62828',
  },
  message: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
})
import { useEffect, useState } from 'react'
import NetInfo, {
  type NetInfoState,
} from '@react-native-community/netinfo'

export interface NetworkStatus {
  isConnected: boolean | null
  isInternetReachable: boolean | null
  isOffline: boolean
}

function getNetworkStatus(state: NetInfoState): NetworkStatus {
  const isConnected = state.isConnected
  const isInternetReachable = state.isInternetReachable

  return {
    isConnected,
    isInternetReachable,
    isOffline: isConnected === false || isInternetReachable === false,
  }
}

export function useNetworkStatus(): NetworkStatus {
  const [network, setNetwork] = useState<NetworkStatus>({
    isConnected: null,
    isInternetReachable: null,
    isOffline: false,
  })

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      setNetwork(getNetworkStatus(state))
    })

    return unsubscribe
  }, [])

  return network
}
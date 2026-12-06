import { useEffect, useState } from 'react'
import NetInfo, {
  type NetInfoState,
} from '@react-native-community/netinfo'

export interface NetworkStatus {
  status: "checking" | "online" | "offline"
  isOnline: boolean | null
  isConnected: boolean | null
  isInternetReachable: boolean | null
  isOffline: boolean
}

function getNetworkStatus(state: NetInfoState): NetworkStatus {
  const isConnected = state.isConnected
  const isInternetReachable = state.isInternetReachable
  const isOffline =
    isConnected === false || isInternetReachable === false
  const isOnline =
    isConnected === true && isInternetReachable === true

  return {
    status: isOffline ? "offline" : isOnline ? "online" : "checking",
    isOnline: isOffline ? false : isOnline ? true : null,
    isConnected,
    isInternetReachable,
    isOffline,
  }
}

export function useNetworkStatus(): NetworkStatus {
  const [network, setNetwork] = useState<NetworkStatus>({
    status: "checking",
    isOnline: null,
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
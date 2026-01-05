import { Platform } from 'react-native';
import { MMKVStorage } from '@utils/mmkv/mmkv';
import { useMMKVString } from 'react-native-mmkv';
import { getUserAgentSync } from 'react-native-device-info';

export const USER_AGENT = 'USER_AGENT';

export const getUserAgent = () => {
  if (Platform.OS === 'ios') {
    return "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";
  }
  // Hardcode a safe iOS User-Agent to avoid Cloudflare blocking on Simulator
  const defaultUA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";
  return MMKVStorage.getString(USER_AGENT) || defaultUA;
};

export default function useUserAgent() {
  const [userAgent = getUserAgentSync(), setUserAgent] =
    useMMKVString(USER_AGENT);

  return {
    userAgent,
    setUserAgent,
  };
}

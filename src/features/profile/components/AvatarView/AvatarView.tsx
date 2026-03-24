import { requireNativeComponent, ViewStyle } from 'react-native';

interface AvatarViewProps {
  name: string;
  style?: ViewStyle;
}

const AvatarView = requireNativeComponent<AvatarViewProps>('AvatarView');
export default AvatarView;

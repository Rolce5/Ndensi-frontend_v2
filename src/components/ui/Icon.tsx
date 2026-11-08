import * as L from 'lucide-react-native';

type Props = {
  name: string;
  size?: number;
  color?: string;
};

export function Icon({
  name,
  size = 20,
  color = '#263238',
}: Props) {
  const Component = (L as any)[name] ?? L.Circle;

  return (
    <Component
      size={size}
      color={color}
      strokeWidth={2}
    />
  );
}
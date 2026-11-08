
import { colors } from "@/theme/colors";
import { useEffect, useState } from "react";
import { Animated, Easing, Text, View } from "react-native";
import Svg, { Circle, Path } from "react-native-svg";


interface FlowLoaderProps {
  full?: boolean;
}

const AnimatedPath = Animated.createAnimatedComponent(Path);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export function FlowLoader({ full = false }: FlowLoaderProps) {
  const size = full ? 64 : 20;

  const [flowProgress] = useState(() => new Animated.Value(0));
  const [pulseProgress] = useState(() => new Animated.Value(0));

  useEffect(() => {
    const flowAnimation = Animated.loop(
      Animated.timing(flowProgress, {
        toValue: 1,
        duration: 1400,
        easing: Easing.linear,
        useNativeDriver: false,
      })
    );

    const pulseAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseProgress, {
          toValue: 1,
          duration: 650,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: false,
        }),
        Animated.timing(pulseProgress, {
          toValue: 0,
          duration: 650,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: false,
        }),
      ])
    );

    flowAnimation.start();
    pulseAnimation.start();

    return () => {
      flowAnimation.stop();
      pulseAnimation.stop();
    };
  }, [flowProgress, pulseProgress]);

  const dashOffset = flowProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -32],
  });

  const circleRadius = pulseProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [3.5, 5],
  });

  const circleOpacity = pulseProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [0.65, 1],
  });

  return (
    <View
      className={
        full
          ? "items-center gap-3 py-6"
          : "flex-row items-center gap-2"
      }
      accessibilityRole="progressbar"
      accessibilityLabel="Loading"
    >
      <Svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        accessible={false}
      >
        <AnimatedPath
          d="M32 7C25 16 18 23 18 34a14 14 0 0 0 25 9"
          stroke={colors.aquaDeep}
          strokeWidth={5}
          strokeLinecap="round"
          strokeDasharray="8 5"
          strokeDashoffset={dashOffset}
        />

        <Path
          d="m41 40 3 8-8 1"
          stroke={colors.aquaSoft}
          strokeWidth={5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <AnimatedCircle
          cx={47}
          cy={47}
          r={circleRadius}
          fill={colors.leaf}
          opacity={circleOpacity}
        />
      </Svg>

      {full && (
        <View className="items-center">
          <Text className="font-heading text-base font-bold text-foreground">
            Ndensi is flowing
          </Text>

          <Text className="mt-1 font-body text-sm text-disabled-foreground">
            Connecting what people need.
          </Text>
        </View>
      )}
    </View>
  );
}

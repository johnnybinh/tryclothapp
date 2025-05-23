import TryClothScreen from "@/component/TryCloth";
import { useLocalSearchParams } from "expo-router";
import { Text } from "react-native";

export default function Camera() {
  const { url } = useLocalSearchParams<{ url: string }>();

  return (
    <>
      <TryClothScreen params={{ url }} />
    </>
  );
}

import { useState } from "react";
import { Text, Image, View, StyleSheet } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Button, ButtonText } from "@/components/ui/button";
import { useForm, SubmitHandler } from "react-hook-form";

type tryForm = {
  content: string | null;
  style: string | null;
};

export default function camera() {
  const { handleSubmit, setValue, watch } = useForm<tryForm>({});
  const onSubmit: SubmitHandler<tryForm> = (data) => {
    console.log(data);
  };

  const pickImage = async (value: any) => {
    // No permissions request is necessary for launching the image library
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    console.log(result);

    if (!result.canceled) {
      setValue(value, result.assets[0].uri);
    }
  };

  return (
    <View style={styles.container}>
      <Image source={require("@/assets/images/women_picture.png")} />{" "}
      <View className="flex flex-col items-center">
        <Text className="font-bold text-2xl">Choose a picture!</Text>
        <Text className="w-1/2 text-center text-xl">
          Chose a picture and{"\n"}see your cloth{"\n"}magically on you
        </Text>
      </View>
      <View className="w-3/4 px-1 flex flex-row justify-center items-center gap-2">
        <Button onPress={() => pickImage("content")} className="w-1/2 h-12">
          <ButtonText>Upload Photos</ButtonText>
        </Button>
        <Button className="w-1/2 h-12" variant="outline">
          <ButtonText>Choose Cloths</ButtonText>
        </Button>
      </View>
      <Button
        onPress={handleSubmit(onSubmit)}
        className="w-3/4 h-12"
        action="positive"
      >
        <ButtonText>Continue</ButtonText>
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  image: {
    width: 200,
    height: 200,
  },
});

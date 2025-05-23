import { useEffect, useState } from "react";
import {
  Text,
  Image,
  View,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Button, ButtonText } from "@/components/ui/button";
import { useForm, SubmitHandler } from "react-hook-form";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { FontAwesome } from "@expo/vector-icons";
import Toast from "react-native-toast-message";

type tryForm = {
  content: ImagePicker.ImagePickerAsset | null;
  style: string | null;
};

export default function trycloth({ params }: { params: { url: string } }) {
  const [selectedCloth, setSelectedCloth] = useState<string | null>(null);
  const [selected, setSelected] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  console.log(params.url);

  const handleBackButton = async () => {
    try {
      router.back();
      await AsyncStorage.removeItem("selectedCloth");
    } catch (error) {
      console.error("Error handling back button", error);
    }
  };

  console.log(params);

  const { handleSubmit, setValue, watch } = useForm<tryForm>({});
  setValue("style", params.url);
  const onSubmit: SubmitHandler<tryForm> = async (data) => {
    const formData = new FormData();
    if (data.content) {
      formData.append("person_image", {
        uri: data.content.uri,
        type: data.content.type,
        name: data.content.fileName || "image.jpg",
      });
    }
    if (data.style) {
      formData.append("cloth_url", data.style);
    }
    await predict(formData);
  };
  const url = process.env.EXPO_PUBLIC_VTON_PATH;
  console.log(url);
  const predict = async (formData: FormData) => {
    try {
      setLoading(true);
      const res = await fetch(`http://${url}:8000/predict`, {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        setLoading(false);
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const data = await res.json();
      setLoading(false);
      router.push(`/output/${encodeURIComponent(data.output_path)}`);
    } catch (error) {
      // artificial delay to show the loading indicator
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setLoading(false);
      Toast.show({
        type: "error",
        text1: "Error during try on cloth",
        text2: "You fucking ugly",
      });
      console.error("Error during prediction:", error);
    }
  };

  const pickImage = async (value: any) => {
    // No permissions request is necessary for launching the image library
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      aspect: [4, 3],
      quality: 1,
    });

    console.log(result.assets?.[0]);

    if (!result.canceled) {
      setValue(value, result.assets?.[0]);
      setSelected(true);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBackButton}>
          <FontAwesome name="arrow-left" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Details</Text>
        <View style={{ width: 24 }} />
      </View>
      <Image source={require("@/assets/images/women_picture.png")} />{" "}
      <View
        className="flex flex-col items-center"
        style={{ marginBottom: 20, gap: 5 }}
      >
        <Text className="font-bold text-2xl">Choose a picture!</Text>
        <Text style={{ width: "75%", textAlign: "center", fontSize: 16 }}>
          Try your cloth without having it!
        </Text>
        <Text style={{ width: "75%", textAlign: "center", fontSize: 16 }}>
          it's just that simple!
        </Text>
      </View>
      <View className="w-3/4 px-1 flex flex-row justify-center items-center gap-2">
        {/* <Button
          style={{ width: "75%", height: 50 }}
          onPress={() => pickImage("content")}
          className="w-1/2 h-12"
        >
          <ButtonText style={{ fontSize: 16 }}>Upload Photos</ButtonText>
        </Button> */}

        {selected == false ? (
          <Button
            style={{ width: "75%", height: 50 }}
            onPress={() => pickImage("content")}
          >
            <ButtonText style={{ fontSize: 16 }}>Upload Photos</ButtonText>
          </Button>
        ) : (
          <Button
            style={{ width: "75%", height: 50 }}
            onPress={() => pickImage("content")}
            variant="outline"
          >
            <ButtonText style={{ fontSize: 16 }}>Change Photos</ButtonText>
          </Button>
        )}
      </View>
      {loading == true ? (
        <Button
          onPress={handleSubmit(onSubmit)}
          style={{ width: "75%", height: 50 }}
          action="positive"
          variant="outline"
        >
          <ActivityIndicator size="large" color="green" />
        </Button>
      ) : (
        <Button
          onPress={handleSubmit(onSubmit)}
          style={{ width: "75%", height: 50 }}
          action="positive"
        >
          <ButtonText style={{ fontSize: 16 }}>Continue</ButtonText>
        </Button>
      )}
      <Toast />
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
    width: 50,
    height: 50,
    resizeMode: "contain",
  },
  header: {
    position: "absolute",
    top: 0,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    paddingTop: 60,
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
    backgroundColor: "#ffffff",
  },
  headerText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333333",
  },
});

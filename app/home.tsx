import { Button } from "@react-navigation/elements";
import { useRouter } from "expo-router";
import { Text, View } from "react-native";

export default function Register() {

  const router = useRouter();

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "lime"
      }}
    >
      <Text>Home</Text>

      <View style={{ flexDirection: "row", gap: 16 }}>
        <Button onPressIn={() => router.navigate("/register")}>
          Cadastre-se
        </Button>

        <Button onPressIn={() => router.replace("/")}>
          Sair
        </Button>

      </View>


    </View>
  );
}

import { Feather, FontAwesome } from "@expo/vector-icons";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Image,
} from "react-native";
export default function Index() {
  return (
    <View style={styles.container}>
      <Image 
        source={require("../../assets/images/logo1.png")}
        
        style={{ width: 120, height: 120, marginBottom: 20 }}
      />
      <Text style={styles.title}>Sign In</Text>

      <Text style={styles.subtitle}>
        Let’s experience the joy of telecare AI.
      </Text>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Email address</Text>

        <View style={styles.inputBox}>
          <Feather name="mail" size={20} color="gray" />

          <TextInput
            placeholder="Enter your email"
            placeholderTextColor="#999"
            style={styles.textInput}
          />
        </View>
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Password</Text>
        {/* <FontAwesome name="lock" size={20} color="gray" /> */}
        <View style={styles.inputBox}>
          <Feather name="lock" size={20} color="gray" />

          <TextInput
            placeholder="Enter your password"
            placeholderTextColor="#999"
            secureTextEntry
            style={styles.textInput}
          />

          <Feather name="eye-off" size={20} color="#bbb" />
        </View>
      </View>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Sign In -></Text>
      </TouchableOpacity>

      <View style={styles.socialContainer}>
        <TouchableOpacity style={styles.socialButton}>
          <FontAwesome name="facebook" size={22} color="#333" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.socialButton}>
          <FontAwesome name="google" size={22} color="#333" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.socialButton}>
          <Feather name="instagram" size={22} color="#333" />
        </TouchableOpacity>
      </View>

      <Text style={styles.bottomText}>
        Don’t have an account? <Text style={styles.greenText}>Sign Up.</Text>
      </Text>

      <Text style={styles.forgotText}>Forgot your password?</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F7F7",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 25,
  },

  title: {
    fontSize: 38,
    fontWeight: "700",
    color: "#222",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    color: "gray",
    textAlign: "center",
  },
  inputContainer: {
    width: "100%",
    marginTop: 40,
  },
  passwordInput: {
    borderColor: "#E5E5E5",
  },

  button: {
    width: "100%",
    backgroundColor: "#8CD300",
    paddingVertical: 18,
    borderRadius: 18,
    marginTop: 30,
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "700",
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 10,
    color: "#333",
  },

  input: {
    backgroundColor: "#fff",
    borderWidth: 2,
    borderColor: "#9BE000",
    borderRadius: 18,
    paddingHorizontal: 20,
    paddingVertical: 16,
    fontSize: 16,
  },
  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderWidth: 2,
    borderColor: "#9BE000",
    borderRadius: 18,
    paddingHorizontal: 15,
  },

  textInput: {
    flex: 1,
    paddingVertical: 16,
    paddingHorizontal: 10,
    fontSize: 16,
  },

  socialContainer: {
    flexDirection: "row",
    marginTop: 40,
    gap: 15,
  },

  socialButton: {
    width: 60,
    height: 60,
    borderRadius: 18,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5E5E5",
  },

  bottomText: {
    marginTop: 30,
    color: "#666",
    fontSize: 14,
  },

  greenText: {
    color: "#8CD300",
    fontWeight: "700",
  },

  forgotText: {
    marginTop: 12,
    color: "#8CD300",
    fontSize: 14,
    fontWeight: "600",
  }
});

import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Platform,
  KeyboardAvoidingView,
  Image,
  StyleSheet,
  ScrollView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Eye, EyeOff, Mail, Lock } from "lucide-react-native";

export const LoginScreen: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    console.log("Login submitted:", email, password);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      <LinearGradient
        colors={["#453063ff", "#2E214D", "#0A050F"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.gradient}
      >
        <SafeAreaView style={styles.safeArea}>
          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={styles.keyboardAvoid}
          >
            <ScrollView contentContainerStyle={styles.scrollContent}>
              {/* ✅ Logo */}
              <View style={styles.logoContainer}>
                <Image
                  source={require("../../../assets/img/logo.png")}
                  style={styles.logo}
                  resizeMode="contain"
                />
              </View>

              {/* ✅ Title */}
              <Text style={styles.title}>Sign In</Text>
              <Text style={styles.subtitle}>Sign in to continue</Text>

              {/* ✅ Social Buttons */}
              <View style={styles.socialRow}>
                <TouchableOpacity style={styles.socialButton}>
                  <Image
                    source={require("../../../assets/img/google.png")}
                    style={styles.socialIcon}
                  />
                  <Text style={styles.socialText}>Google</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.socialButton}>
                  <Image
                    source={require("../../../assets/img/facebook.png")}
                    style={styles.socialIcon}
                  />
                  <Text style={styles.socialText}>Facebook</Text>
                </TouchableOpacity>
              </View>

              {/* Divider */}
              <View style={styles.dividerContainer}>
                <View style={styles.line} />
                <Text style={styles.orText}>Or</Text>
                <View style={styles.line} />
              </View>

              {/* Email */}
              <Text style={styles.label}>Email</Text>
              <View style={styles.inputContainer}>
                <Mail color="#B8A8D6" size={18} />
                <TextInput
                  value={email}
                  onChangeText={setEmail}
                  placeholder="eg.johnfran@gmail.com"
                  placeholderTextColor="#B8A8D6"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  style={styles.input}
                />
              </View>

              {/* Password */}
              <Text style={styles.label}>Password</Text>
              <View style={styles.inputContainer}>
                <Lock color="#B8A8D6" size={18} />
                <TextInput
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Enter your password"
                  placeholderTextColor="#B8A8D6"
                  secureTextEntry={!showPassword}
                  style={styles.input}
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  {showPassword ? (
                    <EyeOff color="#B8A8D6" size={18} />
                  ) : (
                    <Eye color="#B8A8D6" size={18} />
                  )}
                </TouchableOpacity>
              </View>

              {/* Remember + Forgot */}
              <View style={styles.rememberRow}>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <View style={styles.checkbox} />
                  <Text style={styles.rememberText}>Remember me</Text>
                </View>
                <TouchableOpacity>
                  <Text style={styles.forgotText}>Forget Password?</Text>
                </TouchableOpacity>
              </View>

              {/* ✅ Submit Button */}
              <TouchableOpacity style={styles.submitButton} onPress={handleLogin}>
                <Text style={styles.submitText}>Sign In</Text>
              </TouchableOpacity>

              {/* ✅ Footer */}
              <Text style={styles.footerText}>
                Don’t have an account?{" "}
                <Text style={styles.signUpLink}>Sign Up</Text>
              </Text>
            </ScrollView>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  gradient: { flex: 1 },
  safeArea: { flex: 1 },
  keyboardAvoid: { flex: 1 },
  scrollContent: { padding: 24, paddingBottom: 40, alignItems: "center" },

  logoContainer: { marginTop: 60, marginBottom: 16 },
  logo: { width: 90, height: 60 },

  title: {
    fontSize: 26,
    color: "#FFFFFF",
    fontWeight: "bold",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "#C5C5C5",
    textAlign: "center",
    marginBottom: 30,
  },

  socialRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginBottom: 24,
  },
  socialButton: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#3A245B",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    height: 48,
    marginHorizontal: 5,
  },
  socialIcon: { width: 20, height: 20, marginRight: 8 },
  socialText: { color: "#FFFFFF", fontSize: 14, fontWeight: "500" },

  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 16,
  },
  line: { flex: 1, height: 1, backgroundColor: "#5C437A" },
  orText: { color: "#C5C5C5", marginHorizontal: 8, fontSize: 12 },

  label: {
    width: "100%",
    fontSize: 13,
    color: "#C5C5C5",
    marginBottom: 4,
    alignSelf: "flex-start",
  },
  inputContainer: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#3A245B",
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 50,
    marginBottom: 14,
  },
  input: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 14,
    marginLeft: 8,
  },

  rememberRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    marginBottom: 24,
  },
  checkbox: {
    width: 16,
    height: 16,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: "#B8A8D6",
    marginRight: 6,
  },
  rememberText: { color: "#C5C5C5", fontSize: 12 },
  forgotText: { color: "#B8A8D6", fontSize: 12 },

  submitButton: {
    width: "100%",
    backgroundColor: "#7D4EFF",
    height: 52,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#7D4EFF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  submitText: {
    fontSize: 16,
    color: "#FFFFFF",
    fontWeight: "bold",
  },

  footerText: {
    color: "#C5C5C5",
    marginTop: 20,
    fontSize: 13,
  },
  signUpLink: {
    color: "#B88BFF",
    fontWeight: "bold",
  },
});

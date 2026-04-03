import { auth } from "@/config/firebaseConfig";
import { useRouter } from "expo-router";
import { signInWithEmailAndPassword } from "firebase/auth";
import React, { useState } from "react";
import {
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const navigation = useRouter();

    const handleLogin = async () => {
        if (!email || !password) {
            setError("Please enter email and password");
            return;
        }

        try {
            setLoading(true);
            setError("");

            const userCredential = await signInWithEmailAndPassword(
                auth,
                email.trim(),
                password
            );

            console.log("Logged in:", userCredential.user);
            navigation.replace("/(protected)");
        } catch (err: any) {
            console.log("Login Error:", err.message);

            if (err.code === "auth/user-not-found") {
                setError("User not found");
            } else if (err.code === "auth/invalid-credential") {
                setError("Incorrect email or password");
                setTimeout(() => setError(""), 2000);
            } else {
                setError("Oops! Something went wrong. Try again.");
                setTimeout(() => setError(""), 2000);
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === "ios" ? "padding" : undefined}
                keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20} // adjust if needed
            >
                <ScrollView
                    contentContainerStyle={styles.container}
                    keyboardShouldPersistTaps="handled"
                >
                    <Text style={styles.title}>UserFeed👋</Text>
                    <Text style={styles.subtitle}>
                        Login to continue to your account
                    </Text>

                    <TextInput
                        placeholder="Email"
                        placeholderTextColor="#94A3B8"
                        style={styles.input}
                        value={email}
                        onChangeText={setEmail}
                        autoCapitalize="none"
                        keyboardType="email-address"
                    />

                    <TextInput
                        placeholder="Password"
                        placeholderTextColor="#94A3B8"
                        style={styles.input}
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                    />

                    {error ? <Text style={styles.error}>{error}</Text> : null}

                    <TouchableOpacity
                        style={styles.loginBtn}
                        onPress={handleLogin}
                        disabled={loading}
                    >
                        {loading ? (
                            <ActivityIndicator color="#fff" />
                        ) : (
                            <Text style={styles.loginText}>Login</Text>
                        )}
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={{ alignItems: "center", marginTop: 10, flexDirection: "row", justifyContent: "center", gap: 5 }}
                        onPress={() => navigation.replace("/(auth)/signup")}
                    >
                        <Text>Don't have an account?</Text>
                        <Text style={styles.signUp}>Create One 👉</Text>
                    </TouchableOpacity>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

export default Login;

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        justifyContent: "center",
        paddingHorizontal: 20,
        paddingVertical: 40,
    },
    title: {
        fontSize: 28,
        fontWeight: "800",
        color: "black",
        marginBottom: 10,
        textAlign: "center",
    },
    subtitle: {
        fontSize: 14,
        color: "#94A3B8",
        marginBottom: 30,
        textAlign: "center",
    },
    input: {
        backgroundColor: "#f0f0f0",
        color: "black",
        paddingVertical: 14,
        paddingHorizontal: 15,
        borderRadius: 10,
        marginBottom: 15,
        fontSize: 14,
    },
    loginBtn: {
        backgroundColor: "#FF385C",
        paddingVertical: 14,
        borderRadius: 10,
        alignItems: "center",
        marginTop: 10,
    },
    loginText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "700",
    },
    error: {
        color: "#F87171",
        marginBottom: 10,
        textAlign: "center",
    },
    signUp: { textAlign: "center", fontSize: 14, fontWeight: "400", color: "#FF385C" }
});

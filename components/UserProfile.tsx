import { auth } from "@/config/firebaseConfig";
import { resetFeed } from "@/redux/feedSlice";
import { CommonActions, useNavigation } from "@react-navigation/native";
import { signOut } from "firebase/auth";
import React, { useState } from "react";
import {
    Alert,
    Pressable,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { useDispatch } from "react-redux";

interface UserAvatarProps {
    displayName: string;
    email: string;
}

const UserAvatar: React.FC<UserAvatarProps> = ({ displayName, email }) => {
    const [dropdownVisible, setDropdownVisible] = useState(false);
    const dispatch = useDispatch();
    const navigation = useNavigation();

    const handleLogout = async () => {
        try {
            // logout user
            await signOut(auth);

            // Resetting Redux state after logout
            dispatch(resetFeed());

            // Navigating back to the login screen and resetting navigation stack
            navigation.dispatch(
                CommonActions.reset({
                    index: 0,
                    routes: [{ name: "(auth)" }],
                })
            );

            Alert.alert("Logged Out", "You have been logged out!");
        } catch (error) {
            console.log("Logout Error:", error);
            Alert.alert("Error", "Failed to logout.");
        }
    };

    const initial = displayName ? displayName.charAt(0).toUpperCase() : "?";

    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={styles.circle}
                onPress={() => setDropdownVisible((prev) => !prev)}
            >
                <Text style={styles.initial}>{initial}</Text>
            </TouchableOpacity>

            {dropdownVisible && (
                <View style={styles.dropdown}>
                    <Text style={styles.email}>{email}</Text>
                    <Pressable style={styles.logoutBtn} onPress={handleLogout}>
                        <Text style={styles.logoutText}>Logout</Text>
                    </Pressable>
                </View>
            )}
        </View>
    );
};

export default UserAvatar;

const styles = StyleSheet.create({
    container: {
        alignItems: "flex-end",
        marginRight: 20,
    },
    circle: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: "#FF385C",
        justifyContent: "center",
        alignItems: "center",
    },
    initial: {
        color: "#fff",
        fontWeight: "700",
        fontSize: 18,
    },
    dropdown: {
        marginTop: '15%',
        padding: 10,
        width: 200,
        backgroundColor: "#f5f5f5",
        borderRadius: 8,
        position: "absolute",
        right: 0,
        left: "15%",
        top: '60%',
        zIndex: 1,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    email: {
        color: "black",
        marginBottom: 10,
        fontSize: 14,
    },
    logoutBtn: {
        backgroundColor: "#FF385C",
        paddingVertical: 8,
        borderRadius: 6,
        alignItems: "center",
    },
    logoutText: {
        color: "#fff",
        fontWeight: "700",
    },
});

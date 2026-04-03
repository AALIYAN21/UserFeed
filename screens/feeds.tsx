import FeedItem from "@/components/Posts";
import UserAvatar from "@/components/UserProfile";
import { auth } from "@/config/firebaseConfig";
import { fetchPosts } from "@/redux/feedSlice";
import { AppDispatch, RootState } from "@/redux/store";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Button, FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch, useSelector } from "react-redux";

const Feeds = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { posts, loading, error } = useSelector((state: RootState) => state.feed);

    // storing current logged in user info
    const [currentUser, setCurrentUser] = useState<{ displayName: string | null; email: string | null }>({
        displayName: null,
        email: null,
    });

    useEffect(() => {
        // user from firebase authentication
        const user = auth.currentUser;
        if (user) {
            setCurrentUser({ displayName: user.displayName || "User", email: user.email });
        }

        dispatch(fetchPosts());
    }, [dispatch]);

    const handleRefresh = () => {
        dispatch(fetchPosts());
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <UserAvatar displayName={currentUser.displayName || "U"} email={currentUser.email || ""} />
                <Button title="Refresh" onPress={handleRefresh} color="#FF385C" />
            </View>

            {loading && <ActivityIndicator color="#FF385C" size="large" style={{ marginTop: 20 }} />}
            {error && <Text style={styles.error}>{error}</Text>}

            <FlatList
                data={posts}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => <FeedItem item={item} />}
                contentContainerStyle={{ padding: 15 }}
            />
        </SafeAreaView>
    );
};

export default Feeds;

// We could also use useCallback function here to render flatlist items for performance optimization but the data is not much to overuse useCallback here

const styles = StyleSheet.create({
    container: {
        backgroundColor: "white",
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 15,
        paddingVertical: 10
    },
    error: {
        color: "#FF385C",
        textAlign: "center",
        marginTop: 10,
    },
});

import { toggleLike } from "@/redux/feedSlice";
import { RootState } from "@/redux/store";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";

interface FeedItemProps {
  item: {
    id: number;
    title: string;
    body: string;
  };
}

const FeedItem: React.FC<FeedItemProps> = ({ item }) => {
  const dispatch = useDispatch();

  // Accesing state from store
  const likedPosts = useSelector((state: RootState) => state.feed.likedPosts);

  // Check if the post is liked
  const isLiked = likedPosts.includes(item.id);

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.body}>{item.body}</Text>

      <View style={styles.actions}>
        <TouchableOpacity onPress={() => dispatch(toggleLike(item.id))}>
          <Text style={[styles.like, isLiked && styles.liked]}>
            {isLiked ? "Liked❤️" : "Like♡"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default FeedItem;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#e4e4e4",
    borderRadius: 12,
    position: "relative",
    padding: 15,
    marginBottom: 15,
  },
  title: {
    color: "black",
    fontWeight: "700",
    fontSize: 16,
    marginBottom: 8,
  },
  body: {
    color: "#252525",
    fontSize: 14,
    marginBottom: 12,
  },
  actions: {
    flexDirection: "row",
  },
  like: {
    color: "slate",
    fontWeight: "700",
  },
  liked: {
    color: "#FF385C",
  },
});

import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.intro}>
        Android: a value with blank lines between paragraphs loses them. Each run of blank lines
        collapses, and the paragraphs render run together. iOS keeps every blank line.
      </Text>
      <Text style={styles.intro}>
        1. Tap "Open editor".{"\n"}
        2. The value has three blank lines, then one blank line, between three paragraphs.{"\n"}
        3. On Android the paragraphs run together (blank lines dropped); on iOS you see a large gap,
        then a small gap.{"\n"}
        4. Tap "Show stored markdown" to see the markdown the editor holds.
      </Text>
      <Pressable style={styles.button} onPress={() => router.push("/editor")}>
        <Text style={styles.buttonText}>Open editor</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, gap: 20, justifyContent: "center" },
  intro: { fontSize: 16, lineHeight: 22 },
  button: { backgroundColor: "#208AEF", padding: 16, borderRadius: 12, alignItems: "center" },
  buttonText: { color: "#fff", fontSize: 17, fontWeight: "600" },
});

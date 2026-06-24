import { useRef } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import {
  EnrichedMarkdownTextInput,
  type EnrichedMarkdownTextInputInstance,
} from "react-native-enriched-markdown";

// Three paragraphs of plain text: three blank lines before the second, one blank line before the
// third. No markdown features, just standard blank lines. iOS keeps every blank line; on Android
// the parser drops them, so the paragraphs render run together (e.g. "paragraph.Second").
const TEMPLATE =
  "First paragraph.\n\n\n\nSecond paragraph, three blank lines above.\n\nThird paragraph, one blank line above.";

export default function Editor() {
  const ref = useRef<EnrichedMarkdownTextInputInstance>(null);

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.editorBox}>
        <EnrichedMarkdownTextInput
          ref={ref}
          defaultValue={TEMPLATE}
          scrollEnabled={false}
          style={styles.input}
        />
      </View>

      <Pressable
        style={styles.button}
        onPress={async () => {
          const md = await ref.current?.getMarkdown();
          Alert.alert("Stored markdown", JSON.stringify(md ?? "(empty)"));
        }}
      >
        <Text style={styles.buttonText}>Show stored markdown</Text>
      </Pressable>

      <Text style={styles.note}>
        Expected (iOS): a large gap, then a small gap.{"\n"}
        Bug (Android): the paragraphs run together, blank lines dropped.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, gap: 16 },
  editorBox: {
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#d1d5db",
    borderRadius: 10,
    backgroundColor: "#fff",
    minHeight: 200,
  },
  input: { paddingHorizontal: 14, paddingVertical: 12, fontSize: 16, color: "#111" },
  button: { backgroundColor: "#208AEF", padding: 14, borderRadius: 10, alignItems: "center" },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  note: { fontSize: 14, color: "#6b7280" },
});

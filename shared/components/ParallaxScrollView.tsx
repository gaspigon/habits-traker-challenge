import { ReactNode } from "react";
import { Image, StyleSheet, Text, View } from "react-native";

type Props = {
  children: ReactNode;
  title: string;
  subtitle?: string;
  headerImage?: string; 
  headerColor?: string; 
};

const HEADER_HEIGHT = 180;

export default function ParallaxScrollView({
  children,
  title,
  subtitle,
  headerImage,
  headerColor = "#2e86de",
}: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {headerImage ? (
          <Image
            source={{ uri: headerImage }}
            style={styles.headerImage}
            resizeMode="cover"
          />
        ) : (
          <View style={[styles.headerImage, { backgroundColor: headerColor }]} />
        )}
        <View style={styles.overlay} />
        <View style={styles.headerContent}>
          <Text style={styles.title}>{title}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
      </View>


      <View style={styles.content}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    height: HEADER_HEIGHT,
    width: "100%",
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    overflow: "hidden",
    marginBottom: 16,
  },
  headerImage: {
    ...StyleSheet.absoluteFillObject,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.25)",
  },
  headerContent: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
    paddingBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#fff",
  },
  subtitle: {
    fontSize: 14,
    color: "#f0f0f0",
    marginTop: 4,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
});
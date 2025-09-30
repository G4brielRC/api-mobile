import React, { useEffect } from "react";
import { View, ActivityIndicator, Image, StyleSheet } from "react-native";

const SplashScreen = ({ navigation }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace("Home"); // Redireciona para a tela principal
    }, 4000); // Aguarda 4 segundos

    return () => clearTimeout(timer); // Limpa o timer caso o componente seja desmontado
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Image
        source={{
          uri: "https://ingresso-a.akamaihd.net/b2b/production/uploads/article/image/4057/e416561e5a8bc2f64884cc2402682f50.jpg",
        }}
        style={styles.logo}
        resizeMode="contain"
      />
      <ActivityIndicator size="large" color="#3498db" style={styles.loader} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  logo: {
    width: 200,
    height: 200,
    marginBottom: 30,
  },
  loader: {
    marginTop: 10,
  },
});

export default SplashScreen;

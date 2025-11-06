import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function ProfileScreen({ route, navigation }) {
  const { nome, numero } = route.params; // recebendo parâmetros

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Perfil de {nome}</Text>
      <Text style={styles.subText}>Número: {numero}</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.buttonText}>Voltar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ADD8E6', 
  },
  text: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#003366',
    marginBottom: 10,
  },
  subText: {
    fontSize: 18,
    color: '#003366',
    marginBottom: 25,
  },
  button: {
    backgroundColor: '#C8A2C8', 
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10,
    elevation: 3,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

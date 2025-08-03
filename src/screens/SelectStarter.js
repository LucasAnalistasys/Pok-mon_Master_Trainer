import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  FlatList,
  Dimensions,
} from 'react-native';

const starters = [
  {
    name: 'Bulbasaur',
    sprite: require('../../assets/sprites/bulbasaur.png'),
  },
  {
    name: 'Charmander',
    sprite: require('../../assets/sprites/charmander.png'),
  },
  {
    name: 'Squirtle',
    sprite: require('../../assets/sprites/squirtle.png'),
  },
  {
    name: 'Pikachu',
    sprite: require('../../assets/sprites/pikachu.png'),
  },
];

const numColumns = 2;
const screenWidth = Dimensions.get('window').width;
const spacing = 16;
const imageWidth = (screenWidth - spacing * (numColumns + 1)) / numColumns;
const imageHeight = imageWidth; // sprites quadrados

export default function SelectStarterScreen({ navigation, trainerData, setTrainerData }) {
  const [selectedStarterIndex, setSelectedStarterIndex] = useState(
    trainerData.starter !== null ? trainerData.starter : null
  );

  const handleSelectStarter = (index) => {
    setSelectedStarterIndex(index);
  };

  const handleNext = () => {
    if (selectedStarterIndex !== null) {
      // Salva o starter escolhido
      setTrainerData({ ...trainerData, starter: selectedStarterIndex });
      alert(
        `Treinador ${trainerData.name} escolheu ${starters[selectedStarterIndex].name} como starter!`
      );
      // Aqui você pode navegar para a próxima tela do app
    } else {
      alert('Por favor, escolha seu pokémon inicial.');
    }
  };

  const renderItem = ({ item, index }) => (
    <View style={styles.starterContainer}>
      <Image source={item.sprite} style={styles.starterImage} />
      <Text style={styles.starterName}>{item.name}</Text>
      <TouchableOpacity
        style={[
          styles.selectButton,
          selectedStarterIndex === index && styles.selectedButton,
        ]}
        onPress={() => handleSelectStarter(index)}
      >
        <Text style={styles.buttonText}>Eu escolho {item.name}</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.subtitle}>Escolha seu pokémon inicial:</Text>

      <FlatList
        data={starters}
        renderItem={renderItem}
        keyExtractor={(_, index) => index.toString()}
        numColumns={numColumns}
        contentContainerStyle={styles.list}
      />

      <TouchableOpacity
        style={[
          styles.nextButton,
          selectedStarterIndex === null && styles.buttonDisabled,
        ]}
        onPress={handleNext}
        disabled={selectedStarterIndex === null}
      >
        <Text style={styles.buttonText}>Próximo</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  subtitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  list: {
    justifyContent: 'center',
  },
  starterContainer: {
    flex: 1,
    margin: spacing / 2,
    alignItems: 'center',
  },
  starterImage: {
    width: imageWidth,
    height: imageHeight,
    resizeMode: 'contain',
    marginBottom: 8,
  },
  starterName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 6,
  },
  selectButton: {
    backgroundColor: '#007aff',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  selectedButton: {
    backgroundColor: '#34c759',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
  nextButton: {
    marginTop: 30,
    backgroundColor: '#007aff',
    paddingVertical: 14,
    paddingHorizontal: 80,
    borderRadius: 10,
  },
  buttonDisabled: {
    backgroundColor: '#cccccc',
  },
});

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  FlatList,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { trainerSprites } from './src/data/sprites';

const numColumns = 3;
const screenWidth = Dimensions.get('window').width;
const spacing = 12; // margem entre imagens

// Calcula largura da imagem para caber 3 por linha com espaçamento
const imageWidth = (screenWidth - spacing * (numColumns + 1)) / numColumns;
// Proporção baseada em 130x220
const aspectRatio = 220 / 130;
const imageHeight = imageWidth * aspectRatio;

export default function App() {
  const [trainerName, setTrainerName] = useState('');
  const [selectedTrainerIndex, setSelectedTrainerIndex] = useState(null);
  const [confirmedTrainer, setConfirmedTrainer] = useState(false);

  const handleSelectTrainer = (index) => {
    setSelectedTrainerIndex(index);
    setConfirmedTrainer(false);
  };

  const handleConfirmTrainer = () => {
    if (selectedTrainerIndex !== null) {
      setConfirmedTrainer(true);
    }
  };

  const handleNext = () => {
    if (confirmedTrainer && trainerName.trim() !== '') {
      alert(`Treinador ${trainerName} confirmado!`);
      // Navegação futura aqui
    } else {
      alert('Por favor, insira um nome e selecione um treinador.');
    }
  };

  return (
    <View style={styles.container}>
      <Image
        source={require('./assets/images/Pokémon_GO_logo.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.title}>Master Trainer</Text>

      <TextInput
        style={styles.input}
        placeholder="Nome do treinador"
        value={trainerName}
        onChangeText={setTrainerName}
      />

      <Text style={styles.subtitle}>Escolha seu personagem:</Text>

      <FlatList
        data={trainerSprites}
        renderItem={({ item, index }) => (
          <TouchableOpacity
            onPress={() => handleSelectTrainer(index)}
            style={[
              styles.imageWrapper,
              selectedTrainerIndex === index && styles.selectedImage,
              { width: imageWidth, height: imageHeight },
            ]}
          >
            <Image
              source={item}
              style={{ width: '100%', height: '100%', borderRadius: 8 }}
              resizeMode="cover"
            />
          </TouchableOpacity>
        )}
        keyExtractor={(_, index) => index.toString()}
        numColumns={numColumns}
        contentContainerStyle={styles.imageGrid}
      />

      <TouchableOpacity
        style={[
          styles.button,
          selectedTrainerIndex === null && styles.buttonDisabled,
        ]}
        onPress={handleConfirmTrainer}
        disabled={selectedTrainerIndex === null}
      >
        <Text style={styles.buttonText}>Selecionar este treinador</Text>
      </TouchableOpacity>

      {confirmedTrainer && (
        <TouchableOpacity style={styles.buttonNext} onPress={handleNext}>
          <Text style={styles.buttonText}>Próximo</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing,
    backgroundColor: '#fff',
  },
  logo: {
    width: 180,
    height: 80,
    alignSelf: 'center',
    marginBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    alignSelf: 'center',
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 18,
    marginBottom: 12,
  },
  input: {
    height: 40,
    borderColor: '#888',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 20,
  },
  imageGrid: {
    justifyContent: 'center',
    marginBottom: 16,
    paddingHorizontal: spacing / 2,
  },
  imageWrapper: {
    margin: spacing / 2,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: 'transparent',
    overflow: 'hidden',
  },
  selectedImage: {
    borderColor: '#007aff',
  },
  button: {
    backgroundColor: '#007aff',
    paddingVertical: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  buttonDisabled: {
    backgroundColor: '#cccccc',
  },
  buttonNext: {
    backgroundColor: '#34c759',
    paddingVertical: 12,
    borderRadius: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    textAlign: 'center',
  },
});

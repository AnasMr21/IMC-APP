import React, { useState } from 'react';
import { View, Text, TextInput, Button, Image, StyleSheet, ScrollView } from 'react-native';

export default function App() {
  const [poids, setPoids] = useState('');
  const [taille, setTaille] = useState('');
  const [imc, setImc] = useState(null);
  const [imageSource, setImageSource] = useState(null);
  const [categorie, setCategorie] = useState('');

  const calculerIMC = () => {
    const poidsNum = parseFloat(poids);
    const tailleNum = parseFloat(taille);

    if (isNaN(poidsNum) || isNaN(tailleNum) || poidsNum <= 0 || tailleNum <= 0) {
      alert('Veuillez entrer des valeurs valides pour le poids et la taille.');
      return;
    }

    const tailleMetres = tailleNum / 100;
    const imcCalc = poidsNum / (tailleMetres * tailleMetres);

    setImc(imcCalc.toFixed(2));
    afficherImageCategorie(imcCalc);
  };

  const afficherImageCategorie = (imcCalc) => {
    if (imcCalc < 18.5) {
      setCategorie('Underweight');
      setImageSource(require('./assets/maigre.png'));
    } else if (imcCalc >= 18.5 && imcCalc <= 24.9) {
      setCategorie('Normal');
      setImageSource(require('./assets/normal.png'));
    } else if (imcCalc >= 25 && imcCalc <= 29.9) {
      setCategorie('Surpoids');
      setImageSource(require('./assets/surpoids.png'));
    } else if (imcCalc >= 30 && imcCalc <= 34.9) {
      setCategorie('Obèse');
      setImageSource(require('./assets/obese.png'));
    } else if (imcCalc >= 35) {
      setCategorie('Très Obèse');
      setImageSource(require('./assets/t_obese.png'));
    } else {
      setCategorie('Aucune catégorie définie');
      setImageSource(null);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      
      {/* 🔥 IMAGE DU TITRE AJOUTÉE ICI */}
      <Image 
        source={require('./assets/imc_title.png')} 
        style={styles.titleImage}
      />

      <Text style={styles.subtitle}>Calculez votre indice de masse corporelle</Text>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Poids</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={poids}
          onChangeText={setPoids}
          placeholder="kg"
        />
        <Text style={styles.unit}>Kg</Text>
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Taille</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={taille}
          onChangeText={setTaille}
          placeholder="cm"
        />
        <Text style={styles.unit}>Cm</Text>
      </View>

      <View style={styles.buttonContainer}>
        <Button title="Calculer IMC" onPress={calculerIMC} color="#5D3FD3" />
      </View>

      {imc && (
        <>
          <Text style={styles.result}>Votre IMC est : {imc}</Text>
          <Text style={styles.categorie}>Catégorie : {categorie}</Text>
          {imageSource && <Image source={imageSource} style={styles.image} />}
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#fdf6ff',
    flexGrow: 1,
  },

  titleImage: {
    width: 270,
    height: 90,
    resizeMode: 'contain',
    marginTop: 20,
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 16,
    color: '#6A0DAD',
    marginBottom: 30,
  },

  inputGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },

  label: {
    width: 60,
    fontSize: 16,
    fontWeight: 'bold',
  },

  input: {
    borderBottomWidth: 1,
    borderColor: '#aaa',
    width: 80,
    textAlign: 'center',
    fontSize: 16,
    marginHorizontal: 10,
  },

  unit: {
    fontSize: 16,
  },

  buttonContainer: {
    marginVertical: 20,
    width: '60%',
    borderRadius: 20,
    overflow: 'hidden',
  },

  result: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
    color: '#2c2c2c',
  },

  categorie: {
    fontSize: 16,
    color: '#555',
    marginTop: 5,
  },

  image: {
    width: 120,
    height: 120,
    marginTop: 15,
    resizeMode: 'contain',
  },
});

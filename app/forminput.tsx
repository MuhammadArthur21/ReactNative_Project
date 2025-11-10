import { Stack } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  Pressable, // Using Pressable now
  StyleSheet,
  Text, // Need Text for the button title
  TextInput,
  View,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const FormInput = () => {
  const [nama, setNama] = useState('');
  const [nim, setNim] = useState('');
  const [kelas, setKelas] = useState('');

  const handleSave = () => {
    if (!nama.trim() || !nim.trim() || !kelas.trim()) {
      Alert.alert('Error', 'Semua field harus diisi!');
      return;
    }
    Alert.alert('Data Tersimpan', `Nama: ${nama}\nNIM: ${nim}\nKelas: ${kelas}`);
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Stack.Screen options={{ title: 'Form Input' }} />
        <TextInput
          style={styles.input}
          onChangeText={setNama}
          value={nama}
          placeholder="Nama Lengkap"
        />
        <TextInput
          style={styles.input}
          onChangeText={setNim}
          value={nim}
          placeholder="NIM"
          keyboardType="numeric"
        />
        <TextInput
          style={styles.input}
          onChangeText={setKelas}
          value={kelas}
          placeholder="KELAS"
        />
        <Pressable style={styles.button} onPress={handleSave}>
          <Text style={styles.buttonText}>SAVE</Text>
        </Pressable>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 12,
  },
  input: {
    height: 40,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 12,
    borderRadius: 5,
  },
  button: {
    backgroundColor: 'blue',
    borderRadius: 5,
    padding: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  }
});

export default FormInput;
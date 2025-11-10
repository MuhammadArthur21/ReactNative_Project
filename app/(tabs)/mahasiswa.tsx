import { IconSymbol } from '@/components/ui/icon-symbol';
import React from 'react';
import { SectionList, StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const DATA = [
 {
   "title": "Asisten",
   "data": ["Asbil", "Budi", "Charlie", "David"]
 },
 {
   "title": "Mahasiswa Kelas A",
   "data": ["Cindy", "Dina", "Evi", "Fani", "Gina", "Hani", "Ika", "Jeni", "Kiko"]
 },
 {
   "title": "Mahasiswa Kelas B",
   "data": ["Dono", "Kasino", "Indro", "Toto", "Joko", "Budi", "Charlie", "David", "Eko"]
 }
];


const App = () => (
  <SafeAreaProvider>
    <SafeAreaView style={styles.container} edges={['top']}>
      <SectionList
        sections={DATA}
        keyExtractor={(item, index) => item + index}
        renderItem={({item}) => (
          <View style={styles.item}>
            <IconSymbol size={24} name="graduationcap.fill" color="#000"/>
            <Text style={styles.title}>{item}</Text>
          </View>
        )}
        renderSectionHeader={({section: {title}}) => (
          <Text style={styles.header}>{title}</Text>
        )}
      />
    </SafeAreaView>
  </SafeAreaProvider>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: StatusBar.currentHeight,
    marginHorizontal: 16,
  },
  item: {
    backgroundColor: '#d7cd0c9a',
    padding: 20,
    marginVertical: 8,
  },
  header: {
    fontSize: 32,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
  },
});

export default App;
import React, { useState, useEffect, useCallback } from 'react';
import { StyleSheet, View, SectionList, ActivityIndicator, RefreshControl, TouchableOpacity, Linking, Alert } from 'react-native';
import { initializeApp } from 'firebase/app';
import { getDatabase, ref, onValue, remove } from 'firebase/database';
import { ThemedText } from '../../components/themed-text';
import { FontAwesome } from '@expo/vector-icons';
import { ThemedView } from '../../components/themed-view';
import { firebaseConfig } from '../../constants/firebaseConfig';

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

interface Location {
    id: string;
    name: string;
    coordinates: string;
}

interface Section {
    title: string;
    data: Location[];
}

export default function LokasiScreen() {
    const [sections, setSections] = useState<Section[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);


    useEffect(() => {
        const pointsRef = ref(db, 'points/');

        // Listen for data changes
        const unsubscribe = onValue(pointsRef, (snapshot) => {
            const data = snapshot.val();
            if (data) {
                // Transform the Firebase object into an array
                const pointsArray: Location[] = Object.keys(data).map(key => ({
                    id: key,
                    ...data[key]
                }));


                // Format for SectionList
                const formattedData: Section[] = [{
                    title: 'Lokasi Tersimpan',
                    data: pointsArray
                }];
                setSections(formattedData);
            } else {
                setSections([]);
            }
            setLoading(false);
        }, (error) => {
            console.error(error);
            setLoading(false);
        });


        // Cleanup listener on component unmount
        return () => unsubscribe();
    }, []);


    const onRefresh = useCallback(() => {
        setRefreshing(true);
        // Since Firebase provides real-time data, we can simulate a refresh
        // for UX purposes. A real data refetch isn't strictly necessary unless
        // you want to force a re-read from the server.
        setTimeout(() => {
            setRefreshing(false);
        }, 1000);
    }, []);


    const handlePress = (coordinates: string) => {
        if (coordinates) {
            const [latitude, longitude] = coordinates.split(',').map(coord => coord.trim());
            const url = `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;
            Linking.openURL(url);
        }
    };

    const handleDelete = (id: string) => {
        Alert.alert(
            "Hapus Lokasi",
            "Apakah Anda yakin ingin menghapus lokasi ini?",
            [
                {
                    text: "Batal",
                    style: "cancel"
                },
                {
                    text: "Hapus",
                    onPress: () => {
                        const pointRef = ref(db, `points/${id}`);
                        remove(pointRef);
                    },
                    style: "destructive"
                }
            ]
        );
    };

    if (loading) {
        return (
            <ThemedView style={styles.container}>
                <ActivityIndicator size="large" />
            </ThemedView>
        );
    }


    return (
        <View style={styles.container}>
            {sections.length > 0 ? (
                <SectionList
                    sections={sections}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <View style={styles.itemContainer}>
                            <TouchableOpacity onPress={() => handlePress(item.coordinates)} style={styles.item}>
                                <View>
                                    <ThemedText style={styles.itemName}>{item.name}</ThemedText>
                                    <ThemedText>{item.coordinates}</ThemedText>
                                </View>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => handleDelete(item.id)} style={styles.deleteButton}>
                                <FontAwesome name="trash" size={24} color="red" />
                            </TouchableOpacity>
                        </View>
                    )}
                    renderSectionHeader={({ section: { title } }) => (
                        <ThemedText style={styles.header}>{title}</ThemedText>
                    )}
                    refreshControl={
                        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                    }
                />
            ) : (
                <ThemedView style={styles.container}>
                    <ThemedText>Tidak ada data lokasi tersimpan.</ThemedText>
                </ThemedView>
            )}
        </View>
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 22,
        justifyContent: 'center',
        alignItems: 'center',
    },
    itemContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: 16,
        marginVertical: 8,
        backgroundColor: '#a7dcffff',
        borderRadius: 8,
    },
    item: {
        flex: 1,
        padding: 20,
    },
    itemName: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    header: {
        fontSize: 24,
        fontWeight: 'bold',
        backgroundColor: '#000000ff',
        color: '#ffffffff',
        padding: 16,
    },
    deleteButton: {
        padding: 20,
    },
});

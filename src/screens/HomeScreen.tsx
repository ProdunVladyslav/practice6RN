import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Button } from 'react-native';

const users = ['Іван', 'Марія', 'Петро', 'Олена', 'Андрій', 'Софія', 'Максим', 'Анна'];

const HomeScreen = ({ navigation }: any) => {
  const handleUserPress = (userName: string) => {
    navigation.navigate('Profile', { userName });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Список користувачів</Text>
      <FlatList
        data={users}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.userItem} onPress={() => handleUserPress(item)}>
            <Text style={styles.userName}>{item}</Text>
          </TouchableOpacity>
        )}
      />
      <View style={styles.detailsButton}>
        <Button
          title="Перейти до деталей"
          onPress={() => navigation.navigate('Details')}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  userItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  userName: {
    fontSize: 18,
    color: '#333',
  },
  detailsButton: {
    marginTop: 16,
    marginBottom: 16,
  },
});

export default HomeScreen;
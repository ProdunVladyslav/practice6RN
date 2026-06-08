import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const ProfileScreen = ({ route }: any) => {
  const userName = route?.params?.userName || 'Невідомий користувач';

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Профіль користувача</Text>
      <Text style={styles.userName}>{userName}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  userName: {
    fontSize: 18,
    color: '#333',
  },
});

export default ProfileScreen;
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function DetailsScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Екран Деталей</Text>
      
      <TouchableOpacity 
        onPress={() => navigation.goBack()}
        style={{ 
          backgroundColor: '#007AFF', 
          padding: 12, 
          borderRadius: 8, 
          marginTop: 20 
        }}
      >
        <Text style={{ color: 'white', fontWeight: 'bold' }}>Назад</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
  },
});
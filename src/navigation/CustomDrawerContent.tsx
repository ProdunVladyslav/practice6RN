import { View, Text, Image, TouchableOpacity, Alert } from 'react-native';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CustomDrawerContent(props: any) {
  return (
    <DrawerContentScrollView {...props}
      contentContainerStyle={{ flexGrow: 1, padding: 0 }}
    >
      <SafeAreaView style={{ 
        flex: 1,
        padding: 20, 
        justifyContent: 'space-between' 
      }}>
        <View>
          <TouchableOpacity 
            onPress={() => props.navigation.navigate('Profile', { userName: 'Олена Петрівна' })}
            style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 10 }}
          >
            <Image 
              source={require('../../assets/images/avatar.png')} 
              style={{ width: 40, height: 40, borderRadius: 40}} 
            />
            <Text style={{ fontSize: 18, fontWeight: 'bold'}}>Олена Петрівна</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            onPress={() => props.navigation.navigate('Main')}
            style={{ marginTop: 20 }}
          >
            <Text>Список користувачів</Text>
          </TouchableOpacity>
        </View>
        

        <TouchableOpacity 
          style={{ marginTop: 50 }}
          onPress={() => Alert.alert('Вихід', 'Ви натиснули "Вийти"')}
        >
          <Text style={{ color: 'red', fontSize: 18, paddingLeft: 10 }}>Вийти</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </DrawerContentScrollView>
  );
}
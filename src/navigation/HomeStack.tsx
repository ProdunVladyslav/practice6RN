import { createStackNavigator } from '@react-navigation/stack';
import { TouchableOpacity, Text } from 'react-native';
import { DrawerActions } from '@react-navigation/native';
import HomeScreen from '../screens/HomeScreen';
import DetailsScreen from '../screens/DetailsScreen';

const Stack = createStackNavigator();

export default function HomeStack() {
  return (
    <Stack.Navigator
      screenOptions={({ navigation }) => ({
        headerLeft: () => (
          <TouchableOpacity 
            onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
            style={{ marginLeft: 15 }}
          >
            <Text style={{ fontSize: 20 }}>Drawer</Text>
          </TouchableOpacity>
        ),
      })}
    >
      <Stack.Screen name="HomeList" component={HomeScreen} options={{ title: 'Список користувачів' }} />
      <Stack.Screen name="Details" component={DetailsScreen} options={{ title: 'Деталі' }} />
    </Stack.Navigator>
  );
}
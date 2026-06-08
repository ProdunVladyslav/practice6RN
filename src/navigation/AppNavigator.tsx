import { createDrawerNavigator } from '@react-navigation/drawer';
import ProfileScreen from '../screens/ProfileScreen';
import CustomDrawerContent from './CustomDrawerContent';
import HomeStack from './HomeStack';

const Drawer = createDrawerNavigator();

export default function AppNavigator() {
  return (
    <Drawer.Navigator 
      drawerContent={(props) => <CustomDrawerContent {...props} />}
    >
      <Drawer.Screen name="Main" component={HomeStack} options={{ headerShown: false, drawerLabel: 'Список користувачів' }}  />
      <Drawer.Screen name="Profile" component={ProfileScreen} options={{ drawerLabel: 'Профіль користувача' }} />
    </Drawer.Navigator>
  );
}
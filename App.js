import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ventana from './screens/ventana';
const Stack = createNativeStackNavigator();
function HomeScreem({ navigation }) {
  return (
    <View style={styles.container}>
      <Text>Open up App.js to start working on your app!</Text>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("ventana")}>
        <Text style={styles.additionalText}>Vete</Text>
      </TouchableOpacity>
      <StatusBar style="auto" />
    </View>
  );
}
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreem}/>
        <Stack.Screen name='ventana' component={ventana}/>
      </Stack.Navigator>
    </NavigationContainer>
  )
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    padding: 10,
    backgroundColor: '#000',
    borderRadius: 5,
    marginTop: 20,
  },
  additionalText: {
    color: '#fff',
  },
});

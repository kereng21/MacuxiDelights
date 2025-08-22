import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState } from 'react';
import { Button, Image, StyleSheet, Text, TextInput, View } from 'react-native';

export default function OnboardingScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  // ✅ Email validation function
  const isValidEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleNext = async () => {
    await AsyncStorage.setItem('userName', name);
    await AsyncStorage.setItem('userEmail', email);
    await AsyncStorage.setItem('hasOnboarded', 'true');
    // Navigate to Home after saving
    navigation.reset({
      index: 0,
      routes: [{ name: 'Home' }],
    });
  };

  return (
    <View style={styles.container}>
      <Image
        source={require('./assets/images/user.jpg')}
        style={styles.logo}
      />
      <Text style={styles.title}>Welcome to Macuxi Delights🪶</Text> 

      <TextInput
        placeholder="Enter your Full name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />
      <TextInput
        placeholder="Enter your email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <Button
        title="Get Started"
        onPress={handleNext}
        // ✅ only enabled if name is not empty AND email is valid
        disabled={!name || !isValidEmail(email)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex: 1, 
    justifyContent: 'center', 
    padding: 20, 
    backgroundColor: '#99460fff' },

  logo: {
    width: 100, 
    height: 100, 
    alignSelf: 'center', 
    marginBottom: 20, 
    borderRadius: 10 },

  title: { 
    fontSize: 24, 
    marginBottom: 20, 
    textAlign: 'center', 
    fontWeight: 'bold' 
  },

  input: { 
    borderWidth: 1, 
    padding: 10, 
    marginBottom: 15, 
    borderRadius: 5,
    fontWeight: 'bold',
    color: '#000',
    backgroundColor: '#c35f1dff'
  },
});

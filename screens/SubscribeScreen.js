import * as React from 'react';
import { View, Text, TextInput, Pressable, Alert, StyleSheet, Image, Platform  } from 'react-native';
import { validateEmail } from '../utils';

const SubscribeScreen = () => {
  const [email, setEmail] = React.useState('');

  const isValid = validateEmail(email);

  const handleSubscribe = () => {
    if (Platform.OS === 'web') {
      alert('Thanks for subscribing stay tuned!');
    } else {
      Alert.alert('Success', 'Thanks for subscribing stay tuned!');
    }
  };

  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/little-lemon-logo-grey.png')}
        style={styles.logo}
      />

      <Text style={styles.title}>Subscribe to our newsletter for our latest delicious recipes!</Text>

      <TextInput
        style={styles.input}
        placeholder='Type your email'
        keyboardType="email-address"
        textContentType="emailAddress"
        value={email}
        onChangeText={setEmail}
      />

      <Pressable
        style={[
          styles.button,
          { backgroundColor: isValid ? '#324235' : 'gray' }
        ]}
        onPress={handleSubscribe}
        disabled={!isValid}
      >
        <Text style={styles.buttonText}>Subscribe</Text>
      </Pressable>

    </View>
  );
};

export default SubscribeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  logo: {
    width: 120,
    height: 120,
    resizeMode: 'contain',
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    marginBottom: 20,
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 6,
    marginBottom: 20,
  },
  button: {
    padding: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});




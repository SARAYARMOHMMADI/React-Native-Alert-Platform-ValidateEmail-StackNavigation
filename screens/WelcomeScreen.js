import * as React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';

const WelcomeScreen = ({ navigation }) => {
  return(
   <View style={styles.container}>
    <Image 
    source={require('../assets/little-lemon-logo.png')}
    style={styles.logo}
    /> 
    <Text style={styles.title}>
        Little Lemon, your local Mediterranean Bistro
    </Text>
    
    <Pressable
      style={styles.button}
      onPress={() => navigation.navigate('Subscribe')}
    >
      <Text style={styles.buttonText}>Newsletter</Text>
    </Pressable>
   </View>
  );
};

export default WelcomeScreen;


const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  logo: {
    width: 150,
    height: 150,
    resizeMode: 'contain',
    marginVertical: 20,
  },
  title: {
    fontSize: 18,
    marginVertical: 10,
    //fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#324235',
    padding: 12,
    borderRadius: 8,
    marginVertical: 20,
  },
  buttonText: {
    paddingLeft: 50,
    paddingRight: 50,
    color: 'white',
    fontWeight: 'bold',
  },
});
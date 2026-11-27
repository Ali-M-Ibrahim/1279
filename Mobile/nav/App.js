import { useState, useEffect } from 'react';
import { ActivityIndicator, FlatList, TouchableWithoutFeedback, TouchableHighlight, TouchableOpacity, Button, StyleSheet, Text, View, Image, ImageBackground, ScrollView, SafeAreaView } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

export default function App() {


  const Home = ({ navigation }) => {
    const user = {
      email: "Ali@hotmail.com",
      password: "123",
      name: "ali Ibrahim"
    };

    return (
      <View>
        <Text>I am home page</Text>
        <Button onPress={() => navigation.navigate("Portfolio", { id: 1, user: user })} title='go to portfolio'></Button>
        <Button onPress={() => navigation.navigate("About")} title='go to about'></Button>
      </View >
    )
  }

  const About = ({ navigation }) => {
    return (
      <View>
        <Text>I am about page</Text>
        <Button onPress={() => navigation.navigate("Contact")} title='go to contact'></Button>

        <Button onPress={() => navigation.push("About")} title='go to about'></Button>
        <Button onPress={() => navigation.goBack()} title='go back'></Button>

      </View>
    )
  }

  const Contact = ({ navigation }) => {
    return (
      <View>
        <Text>I am contact page</Text>
        <Button onPress={() => navigation.goBack()} title='go back'></Button>
        <Button onPress={() => navigation.popToTop()} title='go to top page'></Button>
      </View>
    )
  }


  const Portfolio = ({ route, navigation }) => {
    const { user } = route.params;
    const { id } = route.params;
    return (
      <View>
        <Text>I am portfolio page {id}</Text>
        <Text>I am {user.name} and my email is {user.email}</Text>
        <Button onPress={() => navigation.goBack()} title='go back'></Button>
      </View>
    )
  }


  const Stack = createNativeStackNavigator();

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name='Home' component={Home} options={{ title: "My screen" }} />
        <Stack.Screen name='About' component={About} />
        <Stack.Screen name='Contact' component={Contact} />
        <Stack.Screen name='Portfolio' component={Portfolio} />


      </Stack.Navigator>
    </NavigationContainer>
  )

}


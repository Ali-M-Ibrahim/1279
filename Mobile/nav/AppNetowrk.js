import { useState } from 'react';
import { ActivityIndicator, FlatList, TouchableWithoutFeedback, TouchableHighlight, TouchableOpacity, Button, StyleSheet, Text, View, Image, ImageBackground, ScrollView, SafeAreaView } from 'react-native';

export default function App() {

  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  const getData = () => {
    setLoading(true);
    fetch("https://reactnative.dev/movies.json")
      .then((promiseObj) => promiseObj.json())
      .then((response) => {
        setTitle(response.title);
        setDesc(response.description);
        setMovies(response.movies);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error)
        setLoading(false);
      });
  }


  const getData2 = async () => {
    setLoading(true);
    try {
      const httpResponse = await fetch("https://reactnative.dev/movies.json");
      // const httpResponse = await fetch("http://10.1.128.150:8000/api/mobile-data");
      const body = await httpResponse.json();
      setTitle(body.title);
      setDesc(body.description);
      setMovies(body.movies);
      setLoading(false);

    } catch (error) {
      console.log(error)
      setLoading(false);
    }
  }


  return (
    <View>
      {loading ?
        <ActivityIndicator size="large" />
        :
        <View>
          <Text>Mobile application</Text>
          <Text>title is: {title}</Text>
          <Text>description is: {desc}</Text>
          {movies.map((row) => {
            return (
              <View>
                <Text>{row.id} - {row.title} - {row.releaseYear}</Text>
              </View>
            )
          })}
          <Button title='get Data' onPress={getData2}></Button>
        </View>
      }
    </View>
  )

}


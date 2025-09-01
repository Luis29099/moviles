import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, Dimensions, TouchableOpacity, TouchableHighlight } from 'react-native';
const windowWidth=Dimensions.get('window').width;
const BotonOpacity=(props)=>{
return(
<TouchableOpacity style={styles.stBotonOp}><Text>{props.text}</Text></TouchableOpacity>
);
}
const BotonHighlight = (props) => {
  return (
    <TouchableHighlight style={styles.stBotonHl}><Text>{props.text}</Text></TouchableHighlight>
  );
};

export default function App() {
  return (
    <View style={styles.container}>
    <View style={{flex:0.75}}></View>
    <View style={[styles.secContainer,{flex:9.25}]}>
      <Text>Componentes View - Text - TouchableOpacity</Text>
      <Text> TouchableHighlight</Text>
      <View style={{flexDirection:'row'}}>
        <BotonOpacity text='Boton 1' />
        <BotonOpacity text='Boton 2' />
      </View>
    </View>
      

      {/* Imagen desde internet */}
      <Image
        source={{ uri: 'https://pbs.twimg.com/profile_images/1382812566800494592/VVryBNaH_400x400.jpg' }}
        style={{ width: 200, height: 200, borderRadius:100, }}
      />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stBotonOp: {
    backgroundColor: 'lightblue',
    padding: 10,
    margin: 5,
    borderRadius: 10,
  },
  stBotonHl: {
    backgroundColor: 'lightgreen',
    padding: 10,
    margin: 5,
    borderRadius: 10,
  },
});

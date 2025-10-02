import React from 'react';
import {View, Text, Button, StyleSheet} from 'react-native';

export default function HomeScreen({navigation}){
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to Fertility Starter</Text>
      <Button title="Daily Check-in" onPress={()=>navigation.navigate('DailyCheckin')} />
      <Button title="Calendar" onPress={()=>navigation.navigate('Calendar')} />
      <Button title="Dashboard" onPress={()=>navigation.navigate('Dashboard')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1, justifyContent:'center', alignItems:'center', padding:16},
  title:{fontSize:20, fontWeight:'600', marginBottom:20}
});

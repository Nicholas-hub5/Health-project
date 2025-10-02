import React from 'react';
import {View, Text, ScrollView} from 'react-native';
import {LineChart} from 'react-native-chart-kit';
import {Dimensions} from 'react-native';

export default function Dashboard(){
  const cycleLengths = [28,29,27,28,30];
  const screenWidth = Dimensions.get('window').width - 32;

  return (
    <ScrollView style={{flex:1, padding:16}}>
      <Text style={{fontSize:18,fontWeight:'600'}}>Progress</Text>

      <Text style={{marginTop:12}}>Cycle length (days)</Text>
      <LineChart
        data={{labels: cycleLengths.map((_,i)=>`C${i+1}`), datasets:[{data: cycleLengths}]}}
        width={screenWidth}
        height={220}
        chartConfig={{backgroundGradientFrom:'#fff', backgroundGradientTo:'#fff', decimalPlaces:0, color:(opacity=1)=>`rgba(28,128,114, ${opacity})`, labelColor:()=>`#666`}}
        bezier
      />

      <Text style={{marginTop:18}}>Mood & Symptom Patterns</Text>
      <View style={{height:120, backgroundColor:'#F7F7F8', borderRadius:8, alignItems:'center', justifyContent:'center'}}>
        <Text>Heatmap placeholder</Text>
      </View>

      <Text style={{marginTop:18}}>Fertility prediction confidence</Text>
      <Text>Next cycle predicted ovulation: Oct 11, confidence 0.64</Text>

      <Text style={{marginTop:18}}>Journal streaks</Text>
      <Text>7-day streak — great job keeping logs!</Text>
    </ScrollView>
  );
}

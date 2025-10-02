import React, {useState} from 'react';
import {View, Text, TouchableOpacity, TextInput, Alert, StyleSheet} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
// Firestore wiring would go here; this is a UI-only placeholder.

export default function DailyCheckin({navigation}){
  const [flow, setFlow] = useState(0);
  const [symptoms, setSymptoms] = useState('');
  const [mood, setMood] = useState(0);
  const [intimacy, setIntimacy] = useState(false);
  const [notes, setNotes] = useState('');

  const save = async ()=> {
    // In production: save to Firebase / Supabase
    Alert.alert('Saved locally (placeholder)', `flow=${flow}, symptoms=${symptoms}`);
    navigation.goBack();
  };

  return (
    <View style={{flex:1,padding:16}}>
      <Text style={{fontSize:18,fontWeight:'600'}}>Daily Check-in</Text>

      <Text style={{marginTop:12}}>Flow</Text>
      <View style={{flexDirection:'row', marginVertical:8}}>
        {[0,1,2,3,4].map(i=> (
          <TouchableOpacity key={i} onPress={()=>setFlow(i)} style={[styles.flowButton, flow===i && styles.flowActive]}>
            <Text>{['None','Spotting','Light','Medium','Heavy'][i]}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text>Symptoms (comma separated)</Text>
      <TextInput value={symptoms} onChangeText={setSymptoms} style={styles.input}/>

      <Text style={{marginTop:12}}>Mood (-2 to +2)</Text>
      <TextInput value={String(mood)} onChangeText={t=>setMood(Number(t)||0)} keyboardType='numeric' style={styles.input}/>

      <View style={{flexDirection:'row', alignItems:'center', marginTop:12}}>
        <Text>Intimacy</Text>
        <TouchableOpacity onPress={()=>setIntimacy(!intimacy)} style={{marginLeft:12}}>
          <Ionicons name={intimacy? 'heart' : 'heart-outline'} size={28} />
        </TouchableOpacity>
      </View>

      <Text style={{marginTop:12}}>Notes</Text>
      <TextInput value={notes} onChangeText={setNotes} multiline style={[styles.input, {height:80}]}/>

      <TouchableOpacity onPress={save} style={styles.saveBtn}>
        <Text style={{color:'#fff', fontWeight:'600'}}>Save</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  flowButton:{padding:10, marginRight:8, borderRadius:8, backgroundColor:'#EEE'},
  flowActive:{backgroundColor:'#6CC4B5'},
  input:{borderWidth:1,borderColor:'#DDD',padding:8, borderRadius:8},
  saveBtn:{marginTop:20, padding:12, backgroundColor:'#6CC4B5', borderRadius:8, alignItems:'center'}
});

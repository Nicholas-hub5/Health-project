import React from 'react';
import {View, Text} from 'react-native';
import {Calendar} from 'react-native-calendars';

export default function CalendarView(){
  const marks = {
    '2025-10-02': {marked:true, dotColor:'#F28C82'},
    '2025-10-09': {marked:true, dotColor:'#6CC4B5'},
    '2025-10-11': {marked:true, dotColor:'#1E7F6C'}
  };

  return (
    <View style={{flex:1}}>
      <Calendar
        markingType={'custom'}
        markedDates={marks}
        onDayPress={(day)=>{ console.log('day', day); }}
      />
    </View>
  );
}

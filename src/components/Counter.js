import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import useCustomCounter from '../hooks/useCustomCounter'

const Counter = () => {
  const { counter , increment, decrement} = useCustomCounter();
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' ,gap:20}}>
      <Text style={{ fontSize: 24 }}>Hello Counter</Text>
      <Text style={{ fontSize: 24 }}>{counter} </Text>
      <TouchableOpacity onPress={increment}><Text style={{ fontSize: 24 }}>Add Value</Text></TouchableOpacity>
      <TouchableOpacity onPress={decrement}><Text style={{ fontSize: 24 }}>Remove Value</Text></TouchableOpacity>
    </View>
  );
};

export default Counter;

const styles = StyleSheet.create({});

import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { decrement, increment, reset } from '../redux/slice/counterSlice';

const ReduxCounter = () => {
  const count = useSelector(state => state.counter.value);
  const dispatch = useDispatch();
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        flex: 1,
      }}
    >
      <Text style={{ fontSize: 24 }}>Hello Counter</Text>
      <Text style={{ fontSize: 24 }}>{count} </Text>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between',width:'90%',alignItems:'center' }}>
        <TouchableOpacity onPress={() => dispatch(increment())}>
          <Text style={{ fontSize: 24 }}>Increment</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => dispatch(reset())}>
          <Text style={{ fontSize: 24 }}>Reset</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => dispatch(decrement())}>
          <Text style={{ fontSize: 24 }}>Decrement</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ReduxCounter;

const styles = StyleSheet.create({});

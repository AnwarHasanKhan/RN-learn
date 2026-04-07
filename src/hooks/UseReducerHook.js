import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useReducer } from 'react';

function reducer1(count, action) {
  if (action === 'increment') {
    return (count += 1);
  }
  if (action === 'decrement') {
    return (count -= 1);
  }
  return count;
}

const UseReducerHook = () => {
  const [count, dispatch] = useReducer(reducer1, 0);

  const increment = () => {
    dispatch('increment');
  };
  const decrement = () => {
    dispatch('decrement');
  };
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 20,
      }}
    >
      <Text style={{ fontSize: 20 }}>UseReducerHook Counter</Text>
      <Text style={{ fontSize: 20 }}>Count: {count}</Text>
      <View style={{ flexDirection: 'row', gap: 20 }}>
        <TouchableOpacity>
          <Text style={{ fontSize: 20 }} onPress={increment}>
            Increment
          </Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text style={{ fontSize: 20 }} onPress={decrement}>
            Decrement
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default UseReducerHook;

const styles = StyleSheet.create({});

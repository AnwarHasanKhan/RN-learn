import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';

const UseStateHook = () => {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count +1);
  };
  const decrement = () => {
    setCount(count -1);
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
      <Text style={{ fontSize: 20 }}>useStatehook Counter</Text>
      <Text style={{ fontSize: 20 }}>Count: {count}</Text>
      <View style={{ flexDirection: 'row', gap: 20 }}>
        <TouchableOpacity>
          <Text style={{ fontSize: 20 }} onPress={increment}>
            Increment
          </Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text style={{ fontSize: 20 }} onPress={decrement}>Decrement</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default UseStateHook;

const styles = StyleSheet.create({});

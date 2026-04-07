import { StyleSheet, Text, TextInput, View } from 'react-native';
import React from 'react';

const CustomTextInput = ({
  placeholder,
  placeholderTextColor,
  onChangeText,
  value,
  keyboardType,
  maxLength,
}) => {
  return (
    <View style={styles.otpInput}>
      <TextInput
        placeholder={placeholder}
        placeholderTextColor={placeholderTextColor}
        maxLength={maxLength}
        value={value}
        keyboardType={keyboardType}
        onChangeText={onChangeText}
        style={{ alignSelf: 'center',fontSize:20,fontWeight:'600' }}
      />
    </View>
  );
};

export default CustomTextInput;

const styles = StyleSheet.create({
  otpInput: {
    width: 45,
    height: 45,
    borderRadius: 10,
    justifyContent: 'center',
    alignContent: 'center',
    backgroundColor: '#f4f4f4',
  },
});

import { ScrollView, StyleSheet, Text, TouchableOpacity, useWindowDimensions, View } from 'react-native';
import React, { useRef, useState } from 'react';
import CustomTextInput from '../components/CustomTextInput';
import { OtpInput } from 'react-native-otp-entry';

const UseRefHook = () => {
  const refCount = useRef(0);
  const [forcedRender, setForcedRender] = useState(false);
  const {height, width, scale, fontScale} = useWindowDimensions();
  console.log('ScreenHeight: ', height)
  console.log('ScreenWidth: ', width)
  console.log('ScreenScale: ', scale)
  console.log('ScreenFontScale: ', fontScale)

  height > width? console.log('Portrait Mode'): console.log('Landscape Mode')

  const increment = () => {
    refCount.current += 1;
    console.log(refCount.current);
    setForcedRender(!forcedRender);
  };
  const decrement = () => {
    refCount.current -= 1;
    console.log(refCount.current);
    setForcedRender(!forcedRender);
  };
  return (
    <ScrollView>
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 30,
      }}
    >
      <View style={{ justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ fontSize: 20 }}>UseRefHook Counter</Text>
        <Text style={{ fontSize: 20 }}>Height: {height}</Text>
        <Text style={{ fontSize: 20 }}>Width: {width}</Text>
        <Text style={{ fontSize: 20 }}>Count: {refCount.current}</Text>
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
      <View
        style={{
          gap: 20,
          paddingVertical: 40,
          paddingHorizontal: 30,
          backgroundColor: '#ccc',
          borderRadius: 10,
        }}
      >
        <View
          style={{
            flexDirection: 'row',
            gap: 30,
            justifyContent: 'space-evenly',
          }}
        >
          <CustomTextInput
            placeholder={' '}
            placeholderTextColor={'grey'}
            inputRef1={1}
            maxLength={1}
            keyboardType="numeric"
          />
          <CustomTextInput
            placeholder={' '}
            placeholderTextColor={'grey'}
            maxLength={1}
            inputRef1={1}
            keyboardType="numeric"
          />
          <CustomTextInput
            placeholder={' '}
            placeholderTextColor={'grey'}
            maxLength={1}
            keyboardType="numeric"
          />
          <CustomTextInput
            placeholder={' '}
            placeholderTextColor={'grey'}
            maxLength={1}
            keyboardType="numeric"
          />
        </View>
        <TouchableOpacity
          style={{
            backgroundColor: '#590aa3',
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: 10,
            padding: 10,
          }}
        >
          <Text style={{ color: '#fff', fontWeight: '700' }}>Verify OTP!</Text>
        </TouchableOpacity>
      </View>
      <View
        style={{
          gap: 20,
          paddingVertical: 40,
          paddingHorizontal: 30,
          backgroundColor: '#ccc',
          borderRadius: 10,
          margin: 40,
        }}
      >
        <OtpInput
          numberOfDigits={4}
          placeholder=" "
          type="numeric"
          onTextChange={text => console.log(text)}
          onFilled={text => console.log(`OTP is ${text}`)}
          textInputProps={{
            accessibilityLabel: 'One-Time Password',
          }}
          textProps={{
            accessibilityRole: 'text',
            accessibilityLabel: 'OTP digit',
            allowFontScaling: false,
          }}
          theme={{
            pinCodeContainerStyle: {
              width: 45,
              height: 47,
              borderRadius: 10,
              justifyContent: 'center',
              alignContent: 'center',
              backgroundColor: '#f4f4f4',
            },
            pinCodeTextStyle: {
              fontSize: 22,
            },
          }}
        />
        <TouchableOpacity
          style={{
            backgroundColor: '#590aa3',
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: 10,
            padding: 10,
          }}
        >
          <Text style={{ color: '#fff', fontWeight: '700' }}>Verify OTP!</Text>
        </TouchableOpacity>
      </View>
    </View>
    </ScrollView>
  );
};

export default UseRefHook;

const styles = StyleSheet.create({});

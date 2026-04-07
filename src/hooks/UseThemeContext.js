import {
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useContext } from 'react';
import { ThemeContext } from '../services/themeContext';

const UseThemeContext = () => {
  const { theme, setTheme, user, CurrentMode } = useContext(ThemeContext);

  const toggleTheme = () => {
    theme === 'light' ? setTheme('dark') : setTheme('light');
  };

  return (
    <View style={{ flex: 1 }}>
      <StatusBar
        backgroundColor="#026fc8"
        barStyle="light-content"
        hidden={true}
        showHideTransition="fade"
      />
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          gap: 20,
          backgroundColor: theme === 'light' ? '#fff' : '#000000',
        }}
      >
        <Text
          style={{ fontSize: 20, color: theme === 'light' ? '#000' : '#fff' }}
        >
          UseThemeContext Theme
        </Text>
        <Text
          style={{ fontSize: 20, color: theme === 'light' ? '#000' : '#fff' }}
        >
          CurrentTheme: {theme}
        </Text>
        <TouchableOpacity onPress={toggleTheme}>
          <Text
            style={{ fontSize: 20, color: theme === 'light' ? '#000' : '#fff' }}
          >
            ToggleTheme
          </Text>
        </TouchableOpacity>
        <View
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: theme === 'light' ? '#fff' : '#000000',
          }}
        >
          <Text
            style={{ fontSize: 20, color: theme === 'light' ? '#000' : '#fff' }}
          >
            CurrentMode: {CurrentMode}
          </Text>
          <Text
            style={{ fontSize: 20, color: theme === 'light' ? '#000' : '#fff' }}
          >
            User: {user}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default UseThemeContext;

const styles = StyleSheet.create({});

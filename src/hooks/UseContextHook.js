import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

const UseContextHook = () => {
  const [theme, setTheme] = useState('Light');

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'Light' ? 'Dark' : 'Light'));
  };
  return (
    <ThemeContext.Provider value={theme}>
      <View
        style={[
          styles.container,
          { backgroundColor: theme === 'Light' ? '#fff' : '#000000' },
        ]}
      >
        <Text
          style={{ fontSize: 20, color: theme === 'Light' ? '#000' : '#fff' }}
        >
          UseContextHook
        </Text>
        <Text
          style={{ fontSize: 20, color: theme === 'Light' ? '#000' : '#fff' }}
        >
          Current Theme: {theme}
        </Text>
        <TouchableOpacity>
          <Text
            style={{
              fontSize: 20,
              color: theme === 'Light' ? '#0091ff' : '#ff0000',
              borderColor: theme === 'Light' ? '#0091ff' : '#ff0000',
              borderWidth: 1,
              padding: 10,
              borderRadius: 10,
              margin: 5,
            }}
            onPress={toggleTheme}
          >
            ToggleThemeButton
          </Text>
        </TouchableOpacity>
        <ThemeDisplay />
      </View>
    </ThemeContext.Provider>
  );
};

function ThemeDisplay() {
  const theme = useContext(ThemeContext);

  return (
    <View>
      <Text
        style={{ fontSize: 20, color: theme === 'Light' ? '#000000' : '#fff' }}
      >
        Theme from Context:
        {theme}
      </Text>
    </View>
  );
}

export default UseContextHook;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
  },
});

import React, { useState } from 'react';
// import UseStateHook from '../hooks/UseStateHook'
// import UseRefHook from '../hooks/UseRefHook';
// import UseReducerHook from '../hooks/UseReducerHook'
// import UseContextHook from '../hooks/UseContextHook';
// // import Counter from '../components/Counter'
// import { Provider } from 'react-redux';
// import { store } from '../redux/store/store';
// import ReduxCounter from '../components/ReduxCounter';
import UseThemeContext from '../hooks/UseThemeContext';
import {ThemeContext} from '../services/themeContext';
import { useWindowDimensions } from 'react-native';

const MainContainer = () => {
  const [theme, setTheme] = useState('light');
  const [user,setUser] = useState('')
  const {height, width} = useWindowDimensions();
  const CurrentMode = height > width? 'Portrait Mode':'Landscape Mode'
  return (
    // <UseStateHook />
    // <UseRefHook />
    // <UseReducerHook />
    // <UseContextHook />
    // <Counter />
    <Provider store={store}>
      <ReduxCounter />
    </Provider>
    // <ThemeContext.Provider value={{ theme, setTheme, user:'Anwar', setUser ,CurrentMode }}>
    //   <UseThemeContext />
    // </ThemeContext.Provider>
  );
};

export default MainContainer;

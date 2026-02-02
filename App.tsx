import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import PasswordGenerator from './src/screens/PasswordGenerator/PasswordGenerator';

function App() {

  return (
    <SafeAreaProvider>
     
      <PasswordGenerator/>
    </SafeAreaProvider>
  );
}

export default App;

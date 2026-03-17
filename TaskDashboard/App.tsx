import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StoreProvider } from './src/app/providers/StoreProvider';
import { DatabaseProvider } from './src/app/providers/DatabaseProvider';
import { ThemeProvider } from './src/app/providers/ThemeContext';
import { UserProvider } from './src/app/providers/UserContext';
import Navigation from './src/app/Navigation';

const App = () => {
  return (
    <SafeAreaProvider>
      <StoreProvider>
        <DatabaseProvider>
          <ThemeProvider>
            <UserProvider>
              <NavigationContainer>
                <Navigation />
              </NavigationContainer>
            </UserProvider>
          </ThemeProvider>
        </DatabaseProvider>
      </StoreProvider>
    </SafeAreaProvider>
  );
};

export default App;

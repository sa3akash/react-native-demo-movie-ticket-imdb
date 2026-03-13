import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import RootNavigator from './navigations/RootNavigator';

function App() {

  // return (
  //   <SafeAreaProvider>
  //     <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
  //     <RootNavigator />
  //   </SafeAreaProvider>
  // );
  return (
    <SafeAreaProvider>
      <StatusBar hidden />
      <RootNavigator />
    </SafeAreaProvider>
  );
}

export default App;

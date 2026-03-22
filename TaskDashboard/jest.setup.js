// Mock WatermelonDB
jest.mock('@nozbe/watermelondb/adapters/sqlite', () => {
  return jest.fn().mockImplementation(() => ({
    // Mock minimal methods needed for tests
  }));
});

jest.mock('@nozbe/watermelondb', () => {
  const original = jest.requireActual('@nozbe/watermelondb');
  return {
    ...original,
    Database: jest.fn().mockImplementation(() => ({
      get: jest.fn().mockReturnValue({
        query: jest.fn().mockReturnValue({
          fetch: jest.fn().mockResolvedValue([]),
          observe: jest.fn().mockReturnValue({
            subscribe: jest.fn().mockReturnValue({ unsubscribe: jest.fn() }),
          }),
        }),
      }),
      write: jest.fn().mockImplementation(cb => cb()),
      batch: jest.fn().mockResolvedValue(true),
    })),
  };
});

// Mock NativeModules
import { NativeModules } from 'react-native';
NativeModules.CameraModule = {
  takePicture: jest.fn(),
};
NativeModules.AvatarView = {};

// Mock other RN components if needed
jest.mock('react-native-safe-area-context', () => {
  const inset = { top: 0, right: 0, bottom: 0, left: 0 };
  return {
    SafeAreaProvider: jest.fn(({ children }) => children),
    SafeAreaView: jest.fn(({ children }) => children),
    useSafeAreaInsets: jest.fn(() => inset),
  };
});

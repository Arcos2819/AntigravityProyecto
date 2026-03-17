import { NativeModules } from 'react-native';
import { PhotoResult } from '../types/Task.types';

const { CameraModule } = NativeModules;

export const takePicture = (): Promise<PhotoResult | null> => {
  if (!CameraModule) {
    console.error('CameraModule is not registered');
    return Promise.reject('CameraModule not found');
  }
  return CameraModule.takePicture();
};

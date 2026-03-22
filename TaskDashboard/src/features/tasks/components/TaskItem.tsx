import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Switch, PermissionsAndroid, Platform } from 'react-native';
import withObservables from '@nozbe/with-observables';
import Task from '@/core/models/Task';
import { takePicture } from '@/shared/native/CameraModule';

interface TaskItemProps {
  task: Task;
}

const TaskItem = ({ task }: TaskItemProps) => {
  const handleToggle = () => {
    task.toggleCompleted();
  };

  const handleAttachPhoto = async () => {
    try {
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.CAMERA,
          {
            title: 'Permiso de Cámara',
            message: 'La aplicación necesita acceso a la cámara para adjuntar fotos.',
            buttonNeutral: 'Preguntar después',
            buttonNegative: 'Cancelar',
            buttonPositive: 'Aceptar',
          }
        );
        if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
          console.warn('Camera permission denied');
          return;
        }
      }

      const result = await takePicture();
      if (result?.uri) {
        await task.attachPhoto(result.uri);
      }
    } catch (error: any) {
      console.error('Camera failed', error);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Switch
          value={task.completed}
          onValueChange={handleToggle}
          trackColor={{ false: '#767577', true: '#81b0ff' }}
          thumbColor={task.completed ? '#2196F3' : '#f4f3f4'}
        />
        <View style={styles.textContainer}>
          <Text style={[styles.title, task.completed && styles.completedText]}>
            {task.title}
          </Text>
        </View>
        <TouchableOpacity onPress={handleAttachPhoto} style={styles.cameraButton}>
          {task.attachmentUri ? (
            <Image source={{ uri: task.attachmentUri }} style={styles.thumbnail} />
          ) : (
            <View style={styles.cameraIconPlaceholder}>
              <Text style={styles.cameraIconText}>📷</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: 12,
    marginVertical: 4,
    marginHorizontal: 16,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  textContainer: {
    flex: 1,
    marginLeft: 12,
  },
  title: {
    fontSize: 16,
    color: '#333',
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#aaa',
  },
  cameraButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  cameraIconPlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  cameraIconText: {
    fontSize: 20,
  },
});

// @ts-ignore
export default withObservables(['task'], ({ task }) => ({
  task: task.observe(),
}))(TaskItem);

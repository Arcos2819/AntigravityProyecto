import React, { useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTasks } from '../hooks/useTasks';
import { useSync } from '../hooks/useSync';
import TaskItem from '../components/TaskItem';
import FilterTabs from '../components/FilterTabs';
import SyncStatusBar from '../components/SyncStatusBar';
import AvatarView from '../../profile/components/AvatarView/AvatarView';
import { useUser } from '../../../app/providers/UserContext';

const DashboardScreen = () => {
  const tasks = useTasks();
  const { syncStatus, startSync } = useSync();
  const { user } = useUser();

  useEffect(() => {
    // Initial sync
    startSync();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.welcome}>Hola,</Text>
          <Text style={styles.title}>Mis Tareas</Text>
        </View>
        <AvatarView name={user.name} style={styles.avatar} />
      </View>
      
      <FilterTabs />
      
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <TaskItem task={item} />}
        refreshControl={
          <RefreshControl 
            refreshing={syncStatus === 'loading'} 
            onRefresh={startSync} 
            colors={['#2196F3']}
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No hay tareas para mostrar.</Text>
          </View>
        }
        contentContainerStyle={styles.listContent}
      />
      
      <SyncStatusBar />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#fff',
  },
  welcome: {
    fontSize: 14,
    color: '#666',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  listContent: {
    paddingBottom: 20,
    paddingTop: 8,
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    color: '#999',
    fontSize: 16,
  },
});

export default DashboardScreen;

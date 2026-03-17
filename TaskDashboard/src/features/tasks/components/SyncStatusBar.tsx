import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import { selectSyncStatus, selectLastSyncAt } from '../store/tasksSelectors';

const SyncStatusBar = () => {
  const syncStatus = useSelector(selectSyncStatus);
  const lastSyncAt = useSelector(selectLastSyncAt);

  const formatTimestamp = (ts: number | null) => {
    if (!ts) return 'Nunca';
    return new Date(ts).toLocaleTimeString();
  };

  return (
    <View style={[styles.container, syncStatus === 'failed' && styles.error]}>
      <Text style={styles.text}>
        {syncStatus === 'loading' ? 'Sincronizando...' : 
         syncStatus === 'failed' ? 'Error de sincronización' : 
         `Última sincronización: ${formatTimestamp(lastSyncAt)}`}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 30,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#ddd',
  },
  error: {
    backgroundColor: '#ffebee',
  },
  text: {
    fontSize: 12,
    color: '#666',
  },
});

export default SyncStatusBar;

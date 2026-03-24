import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useFilterStore } from '../../../shared/zustand/useFilterStore';
import { FilterType } from '../../../shared/types/Task.types';

const FilterTabs = () => {
  const { filter, setFilter } = useFilterStore();

  const tabs: { label: string; value: FilterType }[] = [
    { label: 'Todas', value: 'all' },
    { label: 'Completadas', value: 'completed' },
    { label: 'Pendientes', value: 'pending' },
  ];

  return (
    <View style={styles.container}>
      {tabs.map((tab) => (
        <TouchableOpacity
          key={tab.value}
          style={[styles.tab, filter === tab.value && styles.activeTab]}
          onPress={() => setFilter(tab.value)}
        >
          <Text style={[styles.tabLabel, filter === tab.value && styles.activeTabLabel]}>
            {tab.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: '#2196F3',
  },
  tabLabel: {
    color: '#666',
    fontWeight: '500',
  },
  activeTabLabel: {
    color: '#fff',
  },
});

export default FilterTabs;

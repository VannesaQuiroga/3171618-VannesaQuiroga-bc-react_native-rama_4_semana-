import React from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  TouchableOpacity, 
  StyleSheet, 
  SafeAreaView 
} from 'react-native';

// Importaciones según tu estructura (image_db579b.png)
import { ITEMS } from '../data/mockData'; 
import { useSavedStore } from '../stores/savedStore'; 

// --- FUNCIONES DE AYUDA (Fuera del componente para no estorbar) ---
const getSeverityColor = (severity: string) => {
  const colors: Record<string, string> = {
    high: '#ff4d4d',
    medium: '#ffcc00',
    low: '#4caf50',
  };
  return colors[severity.toLowerCase()] || '#8e94a2';
};

// --- COMPONENTE PRINCIPAL ---
export const HomeScreen = ({ navigation }: any) => {
  const { addItem } = useSavedStore();

  const renderItem = ({ item }: any) => (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => navigation.navigate('Details', { incident: item })}
    >
      <View style={[styles.statusIndicator, { backgroundColor: getSeverityColor(item.severity) }]} />
      
      <View style={styles.cardContent}>
        <View style={styles.headerRow}>
          <Text style={styles.idText}>#{item.id}</Text>
          <Text style={styles.dateText}>{item.timestamp}</Text>
        </View>
        
        <Text style={styles.titleText}>{item.name}</Text>
        <Text style={styles.infoText}> {item.location}</Text>
        <Text style={styles.clientText}>{item.client}</Text>
      </View>
      
      <Text style={styles.arrow}>›</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.titleContainer}>
        <Text style={styles.mainTitle}>Panel de Seguridad</Text>
        <Text style={styles.subTitle}>{ITEMS.length} Reportes activos</Text>
      </View>

      <FlatList
        data={ITEMS}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};


const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1a1d23' },
  titleContainer: { padding: 20, backgroundColor: '#1a1d23' },
  mainTitle: { fontSize: 26, fontWeight: 'bold', color: '#4db8ff' },
  subTitle: { fontSize: 14, color: '#5c6370', marginTop: 4 },
  list: { padding: 16 },
  
  card: {
    flexDirection: 'row',
    backgroundColor: '#2a2e37',
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
    elevation: 4,
  },
  statusIndicator: { width: 5 },
  cardContent: { flex: 1, padding: 12 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  
  idText: { color: '#4db8ff', fontWeight: '700', fontSize: 12 },
  dateText: { color: '#5c6370', fontSize: 11 },
  titleText: { color: '#ffffff', fontSize: 17, fontWeight: 'bold' },
  infoText: { color: '#8e94a2', fontSize: 13, marginTop: 2 },
  clientText: { color: '#5c6370', fontSize: 11, marginTop: 6, fontStyle: 'italic' },
  arrow: { color: '#3e4451', fontSize: 22, alignSelf: 'center', marginRight: 12 },
});
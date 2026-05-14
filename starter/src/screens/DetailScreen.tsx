import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  SafeAreaView, 
  ScrollView, 
  TouchableOpacity 
} from 'react-native';

export const DetailScreen = ({ route, navigation }: any) => {
  // Recibimos el objeto 'incident' desde el HomeScreen
  const { incident } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      {/* Encabezado con botón Volver */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← Volver</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.card}>
          <Text style={styles.label}>Folio del Incidente: #{incident.id}</Text>
          <Text style={styles.title}>{incident.name}</Text>
          
          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <Text style={styles.blueLabel}>UBICACIÓN</Text>
            <Text style={styles.value}>{incident.location}</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.blueLabel}>FECHA Y HORA</Text>
            
            <Text style={styles.value}>{incident.timestamp}</Text>
          </View>

          <View style={styles.descriptionSection}>
            <Text style={styles.blueLabel}>DETALLES DEL SUCESO</Text>
            <Text style={styles.descriptionText}>{incident.description}</Text>
          </View>
          
          <View style={styles.footerInfo}>
             <Text style={styles.footerText}>Cliente: {incident.client}</Text>
             <Text style={styles.footerText}>Guardia: {incident.guardId}</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1a1d23' },
  header: { padding: 20 },
  backButton: { color: '#4db8ff', fontSize: 16, fontWeight: 'bold' },
  scrollContent: { padding: 20 },
  card: { 
    backgroundColor: '#2a2e37', 
    borderRadius: 15, 
    padding: 20, 
    elevation: 8 
  },
  label: { color: '#8e94a2', fontSize: 14, marginBottom: 5 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#ffffff', marginBottom: 15 },
  divider: { height: 1, backgroundColor: '#3e4451', marginVertical: 15 },
  infoRow: { marginBottom: 20 },
  blueLabel: { color: '#4db8ff', fontSize: 12, fontWeight: 'bold', marginBottom: 5 },
  value: { color: '#ffffff', fontSize: 16 },
  descriptionSection: { 
    marginTop: 10, 
    backgroundColor: '#1f232a', 
    padding: 15, 
    borderRadius: 10 
  },
  descriptionText: { color: '#d1d5db', fontSize: 16, lineHeight: 24 },
  footerInfo: { marginTop: 20, flexDirection: 'row', justifyContent: 'space-between' },
  footerText: { color: '#5c6370', fontSize: 12 }
});
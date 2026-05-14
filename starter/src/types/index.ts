// src/types/index.ts
// Interface principal del dominio: Empresa de Seguridad Privada.

export interface Item {
  id: string;
  name: string; // Título del incidente (ej: "Falla de cámara")
  description: string; // Detalles de lo ocurrido
  
  // Campos específicos del dominio de Seguridad
  client: string;      // Nombre del cliente/sede afectado
  guardId: string;     // ID del guardia que reporta
  severity: 'low' | 'medium' | 'high'; // Nivel de prioridad
  location: string;    // Área específica (ej: "Puerta Principal")
  timestamp: string;   // Hora del suceso
}
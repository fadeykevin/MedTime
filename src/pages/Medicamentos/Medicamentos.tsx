import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton,
  IonIcon,
  IonBadge,
  IonFab,
  IonFabButton,
  IonProgressBar,
  IonGrid,
  IonRow,
  IonCol
} from '@ionic/react';
import { add, checkmarkCircle, timeOutline, personCircle } from 'ionicons/icons';
import { useState } from 'react';
import './Medicamentos.css';

interface Medicamento {
  id: number;
  nombre: string;
  dosis: string;
  frecuencia: string;
  horarios: string[];
  duracion: string;
  doctor: string;
  tomadas: number;
  totalDosis: number;
  activo: boolean;
}

const Medicamentos: React.FC = () => {
  const [medicamentos] = useState<Medicamento[]>([
    {
      id: 1,
      nombre: 'Enalapril 10mg',
      dosis: '1 comprimido',
      frecuencia: 'Cada 12 horas',
      horarios: ['08:00', '20:00'],
      duracion: '30 días',
      doctor: 'Dr. Juan Pérez',
      tomadas: 14,
      totalDosis: 30,
      activo: true
    },
    {
      id: 2,
      nombre: 'Metformina 850mg',
      dosis: '1 comprimido',
      frecuencia: 'Cada 8 horas',
      horarios: ['08:00', '16:00', '00:00'],
      duracion: '30 días',
      doctor: 'Dra. María Silva',
      tomadas: 28,
      totalDosis: 30,
      activo: true
    },
    {
      id: 3,
      nombre: 'Omeprazol 20mg',
      dosis: '1 cápsula',
      frecuencia: 'Cada 24 horas',
      horarios: ['08:00'],
      duracion: '30 días',
      doctor: 'Dr. Juan Pérez',
      tomadas: 20,
      totalDosis: 30,
      activo: true
    }
  ]);

  const medicamentosActivos = medicamentos.filter(m => m.activo).length;
  const tomasDiarias = medicamentos.reduce((sum, med) => sum + med.horarios.length, 0);

  const handleAddMedication = () => {
    console.log('Agregar nuevo medicamento');
    // Aquí irá la lógica para agregar medicamento
  };

  const handleEditMedication = (id: number) => {
    console.log('Editar medicamento:', id);
    // Aquí irá la lógica para editar
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar className="custom-toolbar">
          <IonTitle>Medicamentos</IonTitle>
          <div slot="end" className="toolbar-info">
            <span>📡</span>
            <span>🔋90%</span>
          </div>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="ion-padding">
        
        {/* Encabezado */}
        <div className="page-header">
          <h2 className="page-title">💊 Mis Medicamentos</h2>
        </div>

        {/* Resumen en Grid */}
        <IonGrid className="stats-grid">
          <IonRow>
            <IonCol size="4">
              <div className="stat-card">
                <div className="stat-icon">💊</div>
                <div className="stat-value">{medicamentos.length}</div>
                <div className="stat-label">Total</div>
              </div>
            </IonCol>
            <IonCol size="4">
              <div className="stat-card success">
                <div className="stat-icon">✅</div>
                <div className="stat-value">{medicamentosActivos}</div>
                <div className="stat-label">Activos</div>
              </div>
            </IonCol>
            <IonCol size="4">
              <div className="stat-card">
                <div className="stat-icon">⏰</div>
                <div className="stat-value">{tomasDiarias}</div>
                <div className="stat-label">Tomas/día</div>
              </div>
            </IonCol>
          </IonRow>
        </IonGrid>

        {/* Lista de Medicamentos */}
        {medicamentos.map((med) => {
          const progreso = Math.round((med.tomadas / med.totalDosis) * 100);
          
          return (
            <IonCard key={med.id} className="med-detail-card">
              <IonCardContent>
                <div className="med-card-content">
                  
                  <div className="med-header">
                    <div className="med-info">
                      <h3 className="med-name">{med.nombre}</h3>
                      <p className="med-dosage">{med.dosis}</p>
                    </div>
                    <IonBadge className="badge-active">Activo</IonBadge>
                  </div>

                  <div className="med-details">
                    <div className="detail-row">
                      <span className="detail-icon">📋</span>
                      <span className="detail-text">{med.frecuencia}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-icon">🕐</span>
                      <span className="detail-text">
                        Horarios: {med.horarios.join(', ')}
                      </span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-icon">📅</span>
                      <span className="detail-text">Duración: {med.duracion}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-icon">👨‍⚕️</span>
                      <span className="detail-text">{med.doctor}</span>
                    </div>
                  </div>

                  <div className="progress-section">
                    <div className="progress-header">
                      <span className="progress-text">Progreso del tratamiento</span>
                      <span className="progress-percentage">{progreso}%</span>
                    </div>
                    <IonProgressBar 
                      value={progreso / 100} 
                      className="custom-progress"
                    />
                    <p className="progress-info">
                      {med.tomadas} de {med.totalDosis} dosis completadas
                    </p>
                  </div>

                  <IonButton 
                    expand="block" 
                    className="btn-edit"
                    fill="outline"
                    onClick={() => handleEditMedication(med.id)}
                  >
                    ✏️ Editar Medicamento
                  </IonButton>

                </div>
              </IonCardContent>
            </IonCard>
          );
        })}

        {/* Instrucciones */}
        <IonCard className="info-card">
          <IonCardContent>
            <h4 className="info-title">💡 Recomendaciones Importantes</h4>
            <div className="info-list">
              <div className="info-item">
                <span className="info-bullet">•</span>
                <span>Toma tus medicamentos siempre con agua</span>
              </div>
              <div className="info-item">
                <span className="info-bullet">•</span>
                <span>Respeta los horarios indicados por tu médico</span>
              </div>
              <div className="info-item">
                <span className="info-bullet">•</span>
                <span>No suspendas el tratamiento sin consultar</span>
              </div>
              <div className="info-item">
                <span className="info-bullet">•</span>
                <span>Reporta cualquier efecto secundario</span>
              </div>
            </div>
          </IonCardContent>
        </IonCard>

        {/* Espacio para el FAB */}
        <div style={{ height: '80px' }}></div>

        {/* Botón flotante para agregar */}
        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton className="custom-fab" onClick={handleAddMedication}>
            <IonIcon icon={add} />
          </IonFabButton>
        </IonFab>
      </IonContent>
    </IonPage>
  );
};

export default Medicamentos;
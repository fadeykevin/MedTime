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
  IonList,
  IonItem,
  IonLabel,
  IonToggle,
  IonIcon,
  IonButton,
  IonFab,
  IonFabButton
} from '@ionic/react';
import { alarm, notifications, time, add, musicalNote } from 'ionicons/icons';
import { useState } from 'react';
import './Recordatorios.css';

interface Recordatorio {
  id: number;
  medicamento: string;
  hora: string;
  activo: boolean;
  tipo: string;
  cantidadMedicamentos?: number;
}

const Recordatorios: React.FC = () => {
  const [recordatorios, setRecordatorios] = useState<Recordatorio[]>([
    {
      id: 1,
      medicamento: 'Enalapril, Metformina, Omeprazol',
      hora: '08:00',
      activo: true,
      tipo: 'Diario',
      cantidadMedicamentos: 3
    },
    {
      id: 2,
      medicamento: 'Metformina',
      hora: '16:00',
      activo: true,
      tipo: 'Diario',
      cantidadMedicamentos: 1
    },
    {
      id: 3,
      medicamento: 'Enalapril',
      hora: '20:00',
      activo: true,
      tipo: 'Diario',
      cantidadMedicamentos: 1
    },
    {
      id: 4,
      medicamento: 'Metformina',
      hora: '00:00',
      activo: false,
      tipo: 'Diario',
      cantidadMedicamentos: 1
    }
  ]);

  const [soundEnabled, setSoundEnabled] = useState(true);
  const [repeatEnabled, setRepeatEnabled] = useState(true);

  const toggleRecordatorio = (id: number) => {
    setRecordatorios(recordatorios.map(r => 
      r.id === id ? { ...r, activo: !r.activo } : r
    ));
  };

  const handleAddAlarm = () => {
    console.log('Agregar nueva alarma');
    // Aquí irá la lógica para agregar alarma
  };

  const activos = recordatorios.filter(r => r.activo).length;

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar className="custom-toolbar">
          <IonTitle>Recordatorios</IonTitle>
          <div slot="end" className="toolbar-info">
            <span>📡</span>
            <span>🔋90%</span>
          </div>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="ion-padding">
        
        {/* Encabezado */}
        <div className="page-header">
          <h2 className="page-title">⏰ Recordatorios</h2>
        </div>

        {/* Resumen Card */}
        <IonCard className="summary-banner">
          <IonCardContent>
            <div className="summary-content">
              <div className="summary-icon-big">🔔</div>
              <div className="summary-text">
                <h3 className="summary-title">{activos} alarmas activas</h3>
                <p className="summary-subtitle">de {recordatorios.length} configuradas</p>
              </div>
            </div>
          </IonCardContent>
        </IonCard>

        {/* Lista de Alarmas */}
        <IonCard className="section-card">
          <IonCardHeader>
            <IonCardTitle className="section-title">🔔 Mis Alarmas</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <div className="alarms-list">
              {recordatorios.map((rec) => (
                <div key={rec.id} className="alarm-card">
                  <div className="alarm-main">
                    <div className="alarm-info">
                      <div className="alarm-time">{rec.hora}</div>
                      <div className="alarm-meds">
                        {rec.cantidadMedicamentos} medicamento{rec.cantidadMedicamentos !== 1 ? 's' : ''}
                      </div>
                      <div className="alarm-type">{rec.tipo}</div>
                    </div>
                    <div className={`alarm-toggle ${rec.activo ? 'on' : 'off'}`} 
                         onClick={() => toggleRecordatorio(rec.id)}>
                      <div className="toggle-circle"></div>
                    </div>
                  </div>
                  <div className="alarm-detail">
                    <span className="detail-icon">💊</span>
                    <span className="detail-text">{rec.medicamento}</span>
                  </div>
                </div>
              ))}
            </div>
          </IonCardContent>
        </IonCard>

        {/* Configuración de Notificaciones */}
        <IonCard className="section-card">
          <IonCardHeader>
            <IonCardTitle className="section-title">⚙️ Configuración</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <div className="settings-list">
              
              <div className="setting-item">
                <div className="setting-info">
                  <IonIcon icon={musicalNote} className="setting-icon" />
                  <div className="setting-text">
                    <h3 className="setting-title">🔊 Sonido de Alarma</h3>
                    <p className="setting-description">Reproducir sonido en recordatorios</p>
                  </div>
                </div>
                <IonToggle 
                  checked={soundEnabled} 
                  onIonChange={e => setSoundEnabled(e.detail.checked)}
                  className="custom-toggle"
                />
              </div>

              <div className="setting-item">
                <div className="setting-info">
                  <IonIcon icon={time} className="setting-icon" />
                  <div className="setting-text">
                    <h3 className="setting-title">🔁 Repetir Recordatorio</h3>
                    <p className="setting-description">Cada 5 minutos si no se confirma</p>
                  </div>
                </div>
                <IonToggle 
                  checked={repeatEnabled} 
                  onIonChange={e => setRepeatEnabled(e.detail.checked)}
                  className="custom-toggle"
                />
              </div>

            </div>
          </IonCardContent>
        </IonCard>

        {/* Info Card */}
        <IonCard className="tip-card">
          <IonCardContent>
            <h4 className="tip-title">💡 Consejo Importante</h4>
            <p className="tip-text">
              Activa las notificaciones en la configuración de tu dispositivo para no perderte ningún recordatorio de tus medicamentos.
            </p>
          </IonCardContent>
        </IonCard>

        {/* Espacio para el FAB */}
        <div style={{ height: '80px' }}></div>

        {/* Botón flotante para agregar */}
        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton className="custom-fab" onClick={handleAddAlarm}>
            <IonIcon icon={add} />
          </IonFabButton>
        </IonFab>

      </IonContent>
    </IonPage>
  );
};

export default Recordatorios;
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
  IonGrid,
  IonRow,
  IonCol,
  IonBadge,
  IonProgressBar
} from '@ionic/react';
import { alarm, medkit, statsChart, person, checkmarkCircle, timeOutline } from 'ionicons/icons';
import './Home.css';

const Home: React.FC = () => {
  const userName = "Ana María";
  
  // Datos de ejemplo
  const todayStats = {
    taken: 2,
    total: 5,
    compliance: 40 // Porcentaje
  };

  const nextMeds = [
    {
      id: 1,
      name: 'Enalapril 10mg',
      dosage: '1 comprimido',
      time: '16:00',
      timeLeft: '2 horas',
      status: 'pending'
    },
    {
      id: 2,
      name: 'Metformina 850mg',
      dosage: '1 comprimido',
      time: '20:00',
      timeLeft: '6 horas',
      status: 'pending'
    }
  ];

  const handleTakeMed = (medId: number) => {
    console.log('Medicamento tomado:', medId);
    // Aquí irá la lógica para marcar como tomado
  };

  const handleSkipMed = (medId: number) => {
    console.log('Medicamento omitido:', medId);
    // Aquí irá la lógica para omitir
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar className="custom-toolbar">
          <IonTitle>Inicio</IonTitle>
          <div slot="end" className="toolbar-info">
            <span>📡</span>
            <span>🔋90%</span>
          </div>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="ion-padding">
        
        {/* Banner de Bienvenida */}
        <IonCard className="welcome-banner">
          <IonCardContent>
            <h2 className="welcome-title">¡Hola, {userName}! 👋</h2>
            <p className="welcome-subtitle">Lleva el control de tus medicamentos hoy</p>
          </IonCardContent>
        </IonCard>

        {/* Estadísticas del día */}
        <IonGrid className="stats-grid">
          <IonRow>
            <IonCol size="6">
              <div className="stat-card">
                <div className="stat-icon">💊</div>
                <div className="stat-value">{todayStats.taken}/{todayStats.total}</div>
                <div className="stat-label">Hoy</div>
              </div>
            </IonCol>
            <IonCol size="6">
              <div className="stat-card">
                <div className="stat-icon">📊</div>
                <div className="stat-value">92%</div>
                <div className="stat-label">Semana</div>
              </div>
            </IonCol>
          </IonRow>
        </IonGrid>

        {/* Próximas Tomas */}
        <IonCard className="section-card">
          <IonCardHeader>
            <IonCardTitle className="section-title">⏰ Próximas Tomas</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            {nextMeds.map(med => (
              <div key={med.id} className="med-card">
                <div className="med-header">
                  <div className="med-info">
                    <h3 className="med-name">{med.name}</h3>
                    <p className="med-dosage">{med.dosage}</p>
                  </div>
                  <IonBadge className="badge-active">Activo</IonBadge>
                </div>
                
                <div className="med-schedule">
                  <p><strong>⏱️</strong> Próxima toma: {med.time}</p>
                  <p><strong>🕐</strong> En {med.timeLeft}</p>
                </div>

                <div className="med-actions">
                  <IonButton 
                    expand="block" 
                    className="btn-take"
                    onClick={() => handleTakeMed(med.id)}
                  >
                    ✅ Tomar
                  </IonButton>
                  <IonButton 
                    expand="block" 
                    fill="outline"
                    className="btn-skip"
                    onClick={() => handleSkipMed(med.id)}
                  >
                    ⏭️ Omitir
                  </IonButton>
                </div>
              </div>
            ))}
          </IonCardContent>
        </IonCard>

        {/* Progreso del Día */}
        <IonCard className="section-card">
          <IonCardHeader>
            <IonCardTitle className="section-title">📈 Progreso de Hoy</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <div className="progress-display">
              <div className="progress-value">{todayStats.compliance}%</div>
              <p className="progress-label">Cumplimiento del día</p>
            </div>
            <IonProgressBar 
              value={todayStats.compliance / 100} 
              className="custom-progress"
            />
            <p className="progress-detail">
              {todayStats.taken} de {todayStats.total} medicamentos tomados
            </p>
          </IonCardContent>
        </IonCard>

        {/* Accesos Rápidos */}
        <IonCard className="section-card">
          <IonCardHeader>
            <IonCardTitle className="section-title">⚡ Accesos Rápidos</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <IonGrid>
              <IonRow>
                <IonCol size="6">
                  <IonButton expand="block" className="quick-btn" routerLink="/medicamentos">
                    <IonIcon icon={medkit} slot="start" />
                    Medicamentos
                  </IonButton>
                </IonCol>
                <IonCol size="6">
                  <IonButton expand="block" className="quick-btn" routerLink="/recordatorios">
                    <IonIcon icon={alarm} slot="start" />
                    Alarmas
                  </IonButton>
                </IonCol>
              </IonRow>
              <IonRow>
                <IonCol size="6">
                  <IonButton expand="block" className="quick-btn" routerLink="/reportes">
                    <IonIcon icon={statsChart} slot="start" />
                    Reportes
                  </IonButton>
                </IonCol>
                <IonCol size="6">
                  <IonButton expand="block" className="quick-btn" routerLink="/perfil">
                    <IonIcon icon={person} slot="start" />
                    Perfil
                  </IonButton>
                </IonCol>
              </IonRow>
            </IonGrid>
          </IonCardContent>
        </IonCard>

        {/* Consejo del día */}
        <IonCard className="tip-card">
          <IonCardContent>
            <h4 className="tip-title">💡 Consejo del día</h4>
            <p className="tip-text">
              Toma tus medicamentos siempre a la misma hora para crear un hábito saludable.
            </p>
          </IonCardContent>
        </IonCard>

      </IonContent>
    </IonPage>
  );
};

export default Home;
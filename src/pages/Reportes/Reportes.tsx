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
  IonSegment,
  IonSegmentButton,
  IonLabel,
  IonGrid,
  IonRow,
  IonCol,
  IonProgressBar
} from '@ionic/react';
import { useState } from 'react';
import './Reportes.css';

interface DatoSemanal {
  dia: string;
  completadas: number;
  total: number;
  porcentaje: number;
}

interface MedicamentoStats {
  nombre: string;
  tomadas: number;
  total: number;
  porcentaje: number;
}

const Reportes: React.FC = () => {
  const [periodo, setPeriodo] = useState<string>('semana');

  const estadisticas = {
    cumplimiento: 92,
    tomasTotales: 35,
    tomasCompletadas: 32,
    tomasPerdidas: 3,
    racha: 7
  };

  const datosSemana: DatoSemanal[] = [
    { dia: 'Lun', completadas: 5, total: 5, porcentaje: 100 },
    { dia: 'Mar', completadas: 5, total: 5, porcentaje: 100 },
    { dia: 'Mié', completadas: 5, total: 5, porcentaje: 100 },
    { dia: 'Jue', completadas: 5, total: 5, porcentaje: 100 },
    { dia: 'Vie', completadas: 4, total: 5, porcentaje: 80 },
    { dia: 'Sáb', completadas: 5, total: 5, porcentaje: 100 },
    { dia: 'Dom', completadas: 3, total: 5, porcentaje: 60 }
  ];

  const medicamentosStats: MedicamentoStats[] = [
    { nombre: 'Enalapril 10mg', tomadas: 14, total: 14, porcentaje: 100 },
    { nombre: 'Metformina 850mg', tomadas: 20, total: 21, porcentaje: 95 },
    { nombre: 'Omeprazol 20mg', tomadas: 6, total: 7, porcentaje: 86 }
  ];

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar className="custom-toolbar">
          <IonTitle>Reportes</IonTitle>
          <div slot="end" className="toolbar-info">
            <span>📡</span>
            <span>🔋90%</span>
          </div>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="ion-padding">
        
        {/* Encabezado */}
        <div className="page-header">
          <h2 className="page-title">📊 Reportes</h2>
        </div>

        {/* Selector de período */}
        <IonCard className="period-card">
          <IonCardContent>
            <IonSegment 
              value={periodo} 
              onIonChange={e => setPeriodo(e.detail.value as string)}
              className="custom-segment"
            >
              <IonSegmentButton value="semana">
                <IonLabel>Semana</IonLabel>
              </IonSegmentButton>
              <IonSegmentButton value="mes">
                <IonLabel>Mes</IonLabel>
              </IonSegmentButton>
              <IonSegmentButton value="ano">
                <IonLabel>Año</IonLabel>
              </IonSegmentButton>
            </IonSegment>
          </IonCardContent>
        </IonCard>

        {/* Cumplimiento General */}
        <IonCard className="compliance-card">
          <IonCardHeader>
            <IonCardTitle className="section-title">📈 Cumplimiento Semanal</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <div className="compliance-display">
              <div className="compliance-circle">
                <div className="percentage-value">{estadisticas.cumplimiento}%</div>
              </div>
              <p className="compliance-label">Cumplimiento</p>
            </div>
            <IonProgressBar 
              value={estadisticas.cumplimiento / 100} 
              className="custom-progress-large"
            />
            <p className="compliance-text">
              ¡Excelente trabajo! Estás cumpliendo con tu tratamiento.
            </p>
          </IonCardContent>
        </IonCard>

        {/* Estadísticas Grid */}
        <IonGrid className="stats-grid">
          <IonRow>
            <IonCol size="6">
              <div className="stat-card success">
                <div className="stat-icon">✅</div>
                <div className="stat-value">{estadisticas.tomasCompletadas}</div>
                <div className="stat-label">Tomadas</div>
              </div>
            </IonCol>
            <IonCol size="6">
              <div className="stat-card pending">
                <div className="stat-icon">⏭️</div>
                <div className="stat-value">{estadisticas.tomasPerdidas}</div>
                <div className="stat-label">Omitidas</div>
              </div>
            </IonCol>
          </IonRow>
          <IonRow>
            <IonCol size="6">
              <div className="stat-card">
                <div className="stat-icon">📊</div>
                <div className="stat-value">{estadisticas.tomasTotales}</div>
                <div className="stat-label">Programadas</div>
              </div>
            </IonCol>
            <IonCol size="6">
              <div className="stat-card streak">
                <div className="stat-icon">🔥</div>
                <div className="stat-value">{estadisticas.racha}</div>
                <div className="stat-label">Días seguidos</div>
              </div>
            </IonCol>
          </IonRow>
        </IonGrid>

        {/* Gráfico Semanal */}
        <IonCard className="section-card">
          <IonCardHeader>
            <IonCardTitle className="section-title">📅 Última Semana</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <div className="chart-container">
              {datosSemana.map((dato, index) => (
                <div key={index} className="chart-bar">
                  <div className="bar-wrapper">
                    <div 
                      className="bar-fill"
                      style={{ 
                        height: `${dato.porcentaje}%`,
                        background: dato.porcentaje === 100 
                          ? 'linear-gradient(to top, #22c55e, #10b981)' 
                          : dato.porcentaje >= 80
                          ? 'linear-gradient(to top, #fbbf24, #f59e0b)'
                          : 'linear-gradient(to top, #f87171, #ef4444)'
                      }}
                    >
                      <span className="bar-percentage">{dato.porcentaje}%</span>
                    </div>
                  </div>
                  <p className="bar-label">{dato.dia}</p>
                  <p className="bar-value">{dato.completadas}/{dato.total}</p>
                </div>
              ))}
            </div>
          </IonCardContent>
        </IonCard>

        {/* Por Medicamento */}
        <IonCard className="section-card">
          <IonCardHeader>
            <IonCardTitle className="section-title">💊 Por Medicamento</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            {medicamentosStats.map((med, index) => (
              <div key={index} className="med-stat-item">
                <div className="med-stat-header">
                  <span className="med-stat-name">{med.nombre}</span>
                  <span className="med-stat-percentage">{med.porcentaje}%</span>
                </div>
                <IonProgressBar 
                  value={med.porcentaje / 100} 
                  className="custom-progress-med"
                />
                <p className="med-stat-detail">
                  {med.tomadas} de {med.total} dosis
                </p>
              </div>
            ))}
          </IonCardContent>
        </IonCard>

        {/* Logros */}
        <IonCard className="achievements-card">
          <IonCardHeader>
            <IonCardTitle className="section-title">🏆 Logros</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <div className="achievements-list">
              <div className="achievement-item">
                <div className="achievement-icon">🎯</div>
                <div className="achievement-info">
                  <h3 className="achievement-title">7 días consecutivos</h3>
                  <p className="achievement-desc">¡Excelente constancia!</p>
                </div>
              </div>
              <div className="achievement-item">
                <div className="achievement-icon">⭐</div>
                <div className="achievement-info">
                  <h3 className="achievement-title">90% de cumplimiento</h3>
                  <p className="achievement-desc">Muy buen trabajo</p>
                </div>
              </div>
              <div className="achievement-item locked">
                <div className="achievement-icon">🔒</div>
                <div className="achievement-info">
                  <h3 className="achievement-title">30 días perfectos</h3>
                  <p className="achievement-desc">Bloqueado - Sigue así</p>
                </div>
              </div>
            </div>
          </IonCardContent>
        </IonCard>

        {/* Recomendaciones */}
        <IonCard className="recommendations-card">
          <IonCardHeader>
            <IonCardTitle className="section-title">💡 Recomendaciones</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <div className="recommendations-list">
              <div className="recommendation-item">
                <span className="recommendation-icon">✅</span>
                <span className="recommendation-text">Excelente adherencia esta semana</span>
              </div>
              <div className="recommendation-item">
                <span className="recommendation-icon">📅</span>
                <span className="recommendation-text">Intenta mantener la constancia los fines de semana</span>
              </div>
              <div className="recommendation-item">
                <span className="recommendation-icon">⏰</span>
                <span className="recommendation-text">Revisa los recordatorios de la tarde</span>
              </div>
            </div>
          </IonCardContent>
        </IonCard>

        {/* Espacio inferior */}
        <div style={{ height: '20px' }}></div>

      </IonContent>
    </IonPage>
  );
};

export default Reportes;
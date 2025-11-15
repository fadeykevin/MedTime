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
  IonIcon,
  IonButton,
  IonToggle
} from '@ionic/react';
import { 
  person, 
  call, 
  mail, 
  calendar, 
  water, 
  notifications, 
  moon, 
  language, 
  shield, 
  help,
  logOut,
  chevronForward
} from 'ionicons/icons';
import { useState } from 'react';
import './Perfil.css';

const Perfil: React.FC = () => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [nightModeEnabled, setNightModeEnabled] = useState(false);

  const handleLogout = () => {
    console.log('Cerrando sesión...');
    // Aquí irá la lógica de logout
  };

  const handleAddCaregiver = () => {
    console.log('Agregar cuidador');
    // Lógica para agregar cuidador
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar className="custom-toolbar">
          <IonTitle>Perfil</IonTitle>
          <div slot="end" className="toolbar-info">
            <span>📡</span>
            <span>🔋90%</span>
          </div>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="ion-padding">
        
        {/* Tarjeta de perfil con avatar */}
        <IonCard className="profile-header-card">
          <IonCardContent>
            <div className="profile-avatar-section">
              <div className="profile-avatar">
                <span className="avatar-icon">👤</span>
              </div>
              <div className="profile-name-section">
                <h2 className="profile-name">Ana María López</h2>
                <p className="profile-email">ana.lopez@email.com</p>
              </div>
            </div>
          </IonCardContent>
        </IonCard>

        {/* Información Personal */}
        <IonCard className="section-card">
          <IonCardHeader>
            <IonCardTitle className="section-title">👤 Información Personal</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <div className="info-list">
              <div className="info-item">
                <div className="info-left">
                  <span className="info-label">Nombre</span>
                </div>
                <div className="info-right">
                  <span className="info-value">Ana María López</span>
                </div>
              </div>
              
              <div className="info-item">
                <div className="info-left">
                  <span className="info-label">Edad</span>
                </div>
                <div className="info-right">
                  <span className="info-value">45 años</span>
                </div>
              </div>

              <div className="info-item">
                <div className="info-left">
                  <span className="info-label">Tipo de Sangre</span>
                </div>
                <div className="info-right">
                  <span className="info-value">O+</span>
                </div>
              </div>

              <div className="info-item">
                <div className="info-left">
                  <span className="info-label">Teléfono</span>
                </div>
                <div className="info-right">
                  <span className="info-value">+56 9 1234 5678</span>
                </div>
              </div>

              <div className="info-item no-border">
                <div className="info-left">
                  <span className="info-label">Email</span>
                </div>
                <div className="info-right">
                  <span className="info-value small">ana.lopez@email.com</span>
                </div>
              </div>
            </div>
          </IonCardContent>
        </IonCard>

        {/* Configuración */}
        <IonCard className="section-card">
          <IonCardHeader>
            <IonCardTitle className="section-title">⚙️ Configuración</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <div className="settings-list">
              
              <div className="setting-item">
                <div className="setting-info">
                  <IonIcon icon={notifications} className="setting-icon" />
                  <div className="setting-text">
                    <h3 className="setting-title">🔔 Notificaciones</h3>
                    <p className="setting-description">Alertas de medicamentos</p>
                  </div>
                </div>
                <IonToggle 
                  checked={notificationsEnabled} 
                  onIonChange={e => setNotificationsEnabled(e.detail.checked)}
                  className="custom-toggle"
                />
              </div>

              <div className="setting-item">
                <div className="setting-info">
                  <IonIcon icon={moon} className="setting-icon" />
                  <div className="setting-text">
                    <h3 className="setting-title">🌙 Modo Nocturno</h3>
                    <p className="setting-description">No molestar (22:00 - 07:00)</p>
                  </div>
                </div>
                <IonToggle 
                  checked={nightModeEnabled} 
                  onIonChange={e => setNightModeEnabled(e.detail.checked)}
                  className="custom-toggle"
                />
              </div>

              <div className="setting-item clickable">
                <div className="setting-info">
                  <IonIcon icon={language} className="setting-icon" />
                  <div className="setting-text">
                    <h3 className="setting-title">🌐 Idioma</h3>
                    <p className="setting-description">Español</p>
                  </div>
                </div>
                <IonIcon icon={chevronForward} className="arrow-icon" />
              </div>

            </div>
          </IonCardContent>
        </IonCard>

        {/* Modo Cuidador */}
        <IonCard className="caregiver-card">
          <IonCardHeader>
            <IonCardTitle className="section-title">👥 Modo Cuidador</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <p className="caregiver-description">
              Permite que familiares o cuidadores reciban notificaciones sobre tus medicamentos.
            </p>
            
            <div className="caregiver-list">
              <div className="caregiver-item">
                <div className="caregiver-avatar">👤</div>
                <div className="caregiver-info">
                  <h3 className="caregiver-name">María González</h3>
                  <p className="caregiver-role">Hija - Contacto de emergencia</p>
                </div>
              </div>
            </div>

            <IonButton 
              expand="block" 
              className="btn-add-caregiver"
              onClick={handleAddCaregiver}
            >
              ➕ Agregar Cuidador
            </IonButton>
          </IonCardContent>
        </IonCard>

        {/* Otras Opciones */}
        <IonCard className="section-card">
          <IonCardContent>
            <div className="settings-list">
              
              <div className="setting-item clickable">
                <div className="setting-info">
                  <IonIcon icon={shield} className="setting-icon" />
                  <div className="setting-text">
                    <h3 className="setting-title">🔒 Privacidad y Seguridad</h3>
                  </div>
                </div>
                <IonIcon icon={chevronForward} className="arrow-icon" />
              </div>

              <div className="setting-item clickable">
                <div className="setting-info">
                  <IonIcon icon={help} className="setting-icon" />
                  <div className="setting-text">
                    <h3 className="setting-title">❓ Ayuda y Soporte</h3>
                  </div>
                </div>
                <IonIcon icon={chevronForward} className="arrow-icon" />
              </div>

            </div>
          </IonCardContent>
        </IonCard>

        {/* Premium Banner */}
        <IonCard className="premium-card">
          <IonCardContent>
            <div className="premium-content">
              <div className="premium-icon">💊</div>
              <div className="premium-text">
                <h3 className="premium-title">MedTime Premium</h3>
                <p className="premium-subtitle">Recordatorios ilimitados y estadísticas avanzadas</p>
              </div>
            </div>
          </IonCardContent>
        </IonCard>

        {/* Botón de Logout */}
        <IonButton 
          expand="block" 
          className="btn-logout"
          onClick={handleLogout}
        >
          <IonIcon icon={logOut} slot="start" />
          🚪 Cerrar Sesión
        </IonButton>

        {/* Info de versión */}
        <div className="version-info">
          <p className="version-text">MedTime v1.0.0</p>
          <p className="version-text">© 2024 - Desarrollado por Kevin Rodas</p>
        </div>

        {/* Espacio inferior */}
        <div style={{ height: '20px' }}></div>

      </IonContent>
    </IonPage>
  );
};

export default Perfil;
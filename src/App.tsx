import { Redirect, Route } from 'react-router-dom';
import {
  IonApp,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
  setupIonicReact
} from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { home, medkit, alarm, statsChart, person } from 'ionicons/icons';

/* Pages */
import Home from './pages/Home/Home';
import Medicamentos from './pages/Medicamentos/Medicamentos';
import Recordatorios from './pages/Recordatorios/Recordatorios';
import Reportes from './pages/Reportes/Reportes';
import Perfil from './pages/Perfil/Perfil';

/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

/* Optional CSS utils that can be commented out */
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

/* Theme variables */
import './theme/variables.css';

setupIonicReact();

const App: React.FC = () => (
  <IonApp>
    <IonReactRouter>
      <IonTabs>
        <IonRouterOutlet>
          <Route exact path="/home">
            <Home />
          </Route>
          <Route exact path="/medicamentos">
            <Medicamentos />
          </Route>
          <Route exact path="/recordatorios">
            <Recordatorios />
          </Route>
          <Route exact path="/reportes">
            <Reportes />
          </Route>
          <Route exact path="/perfil">
            <Perfil />
          </Route>
          <Route exact path="/">
            <Redirect to="/home" />
          </Route>
        </IonRouterOutlet>

        <IonTabBar slot="bottom">
          <IonTabButton tab="home" href="/home">
            <IonIcon aria-hidden="true" icon={home} />
            <IonLabel>Inicio</IonLabel>
          </IonTabButton>

          <IonTabButton tab="medicamentos" href="/medicamentos">
            <IonIcon aria-hidden="true" icon={medkit} />
            <IonLabel>Medicamentos</IonLabel>
          </IonTabButton>

          <IonTabButton tab="recordatorios" href="/recordatorios">
            <IonIcon aria-hidden="true" icon={alarm} />
            <IonLabel>Recordatorios</IonLabel>
          </IonTabButton>

          <IonTabButton tab="reportes" href="/reportes">
            <IonIcon aria-hidden="true" icon={statsChart} />
            <IonLabel>Reportes</IonLabel>
          </IonTabButton>

          <IonTabButton tab="perfil" href="/perfil">
            <IonIcon aria-hidden="true" icon={person} />
            <IonLabel>Perfil</IonLabel>
          </IonTabButton>
        </IonTabBar>
      </IonTabs>
    </IonReactRouter>
  </IonApp>
);

export default App;
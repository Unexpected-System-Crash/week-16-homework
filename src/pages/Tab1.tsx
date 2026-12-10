import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonList, IonListHeader, IonItem, IonLabel  } from '@ionic/react';
import React, {useState, useEffect} from 'react';
import ExploreContainer from '../components/ExploreContainer';
import './Tab1.css';

const Tab1: React.FC = () => {

  const [dataset, setDataset] = useState([]);

  const dataURL = "https://dev-cs-55-week-12-homework.pantheonsite.io/wp-json/twentytwentyfive-child/v1/steam-game";

  useEffect(() => {
    fetch(dataURL)
    .then(response => response.json())
    .then(data => setDataset(data))
  },[])
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>steam games</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonList id="things-list">
        <IonListHeader>Things</IonListHeader>
        {dataset.map((item, index) => (
          <IonItem lines="inset" key={index}>
            <IonLabel>
              <h4>{item.game_name}</h4>
              <p>{item.game_type}</p>
              <p>{item.play_hours}</p>
              <address>{item.rating}</address>
            </IonLabel>
          </IonItem>
        ))}
      </IonList>
    </IonPage>
  );
};

export default Tab1;

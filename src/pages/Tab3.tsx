import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonList, IonListHeader, IonItem, IonLabel  } from '@ionic/react';
import React, {useState, useEffect} from 'react';
import ExploreContainer from '../components/ExploreContainer';
import './Tab3.css';

const Tab3: React.FC = () => {


    const [dataset, setDataset] = useState([]);
  
    const dataURL = "https://dev-cs-55-week-12-homework.pantheonsite.io/wp-json/twentytwentyfive-child/v1/message";
  
    useEffect(() => {
      fetch(dataURL)
      .then(response => response.json())
      .then(data => setDataset(data))
    },[])

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Messages</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonList id="messages-list">
        <IonListHeader>Messages</IonListHeader>
        {dataset.map((item, index) => (
          <IonItem lines="inset" key={index}>
            <IonLabel>
              <h4>{item.message_sender}</h4>
              <p>{item.rating}</p>
              <p>{item.contents}</p>
              <img>{item.message_screenshot}</img>
            </IonLabel>
          </IonItem>
        ))}
      </IonList>
    </IonPage>
  );
};

export default Tab3;

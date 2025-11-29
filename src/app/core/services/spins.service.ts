import { Injectable } from '@angular/core';
import { Firestore, collection, addDoc, collectionData, query, orderBy, limit } from '@angular/fire/firestore';
import { SpinRecord } from '../models/spin-record.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SpinsService {
  private colPath = 'spins';

  constructor(private firestore: Firestore) {}

  async saveSpin(record: SpinRecord) {
    const colRef = collection(this.firestore, this.colPath);
    const docRef = await addDoc(colRef, record);
    return docRef.id;
  }

  getLastSpins(limitCount = 20): Observable<any[]> {
    const colRef = collection(this.firestore, this.colPath);
    const q = query(colRef, orderBy('createdAt', 'desc'), limit(limitCount));
    return collectionData(q, { idField: 'id' });
  }
}

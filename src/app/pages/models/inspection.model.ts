import { InspectionStatus } from '../../shared/constants';
import { EquipmentModel } from './equipment.model';
import { UserModel } from './user.model';

export interface InspectionModel {
  id: string;
  time: Date;
  technicalId: string;
  location: string;
  orderNumber: string;
  operatorId: string;
  department: string;
  currentHmr: string;
  status: InspectionStatus;
  inspector: UserModel;
  equipment: EquipmentModel;
}

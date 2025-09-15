import { UserRole, UserStatus } from '../../shared/constants';

export interface UserModel {
  id: string;
  referenceId: string;
  firstName: string;
  lastName: string;
  status: UserStatus;
  role: UserRole;
}

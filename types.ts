
export enum Page {
  Home = 'home',
  TechnicalPortal = 'technical-portal',
  PublishVehicle = 'publish-vehicle',
  VehicleDetail = 'vehicle-detail',
  UserRegistration = 'user-registration',
  Guarantee = 'guarantee'
}

export interface NavItem {
  label: string;
  page: Page;
  icon?: string;
}

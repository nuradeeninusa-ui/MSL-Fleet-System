export type VehicleStatus = "active" | "idle" | "maintenance";

export type RoleType = 'admin' | 'manager' | 'mechanic' | 'driver';

export type Vehicle = {
  id: string;
  driver: string;
  make: string;
  model: string;
  year: number;
  licensePlate: string;
  vin: string;
  status: VehicleStatus;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  fuelLevel: number; // percentage
  odometer: number; // in miles
};

export type MaintenanceTask = {
  id: string;
  vehicleId: string;
  lastServiceDate: string;
  lastServiceMileage: number;
  nextServiceDate: string;
  nextServiceMileage: number;
  status: "upcoming" | "overdue" | "ok";
};

export type Alert = {
  id: string;
  vehicleId: string;
  type: "deviation" | "stop" | "maintenance" | "speeding";
  message: string;
  timestamp: string;
};

export type RouteLog = {
  id: string;
  vehicleId: string;
  date: string;
  startTime: string;
  endTime: string;
  startLocation: string;
  endLocation: string;
  distance: number; // miles
  deviations: number;
};

export type Role = {
  id: string;
  role: string;
  responsibilities: string[];
};

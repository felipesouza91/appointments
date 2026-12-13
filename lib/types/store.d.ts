export type StorePeriod = {
  id: string;
  day: string;
  startHour: string;
  endHour: string;
};

export type StoreResume = {
  id: string;
  name: string;
  description?: string;
  address: string;
  scheduleDuration: number;
  createdAt: Date;
  updatedAt: Date;
};

export type Store = {
  id: string;
  name: string;
  description?: string;
  address: string;
  scheduleDuration: number;
  createdAt: Date;
  updatedAt: Date;
  configurations: StorePeriod[];
};

export type Period = {
  date: Date;
  available: boolean;
};

export type StoreWithPeriods = {
  id: string;
  name: string;
  description?: string;
  address: string;
  scheduleDuration: number;
  createdAt: Date;
  updatedAt: Date;
  slug: string;
  periods: Period[];
};

export type PeriodCreateStoreDTO = {
  day: string;
  startHour: string;
  endHour: string;
};

export type CreateStoreDTO = {
  name: string;
  description?: string;
  address: string;
  scheduleDuration: number;
  configurations: PeriodCreateStoreDTO[];
};

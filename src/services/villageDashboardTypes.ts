export type VillageStatistics = {
  id: number;
  villageId: number;
  villageName: string | null;
  totalPopulation: number;
  malePopulation: number;
  femalePopulation: number;
  totalVoters: number;
  totalWards: number;
  totalHouseholds: number;
  nextGramSabhaDate: string | null;
  updatedAt?: string | null;
};

export type VillageStatisticsRequest = Omit<VillageStatistics, "id" | "villageId" | "villageName" | "updatedAt">;

export type VillageOfficial = {
  id: number;
  villageId: number;
  villageName: string | null;
  fullName: string;
  designation: string;
  mobileNumber: string;
  email: string | null;
  termStartDate: string | null;
  termEndDate: string | null;
  active: boolean;
  createdAt?: string | null;
  updatedAt?: string | null;
};

export type VillageOfficialRequest = {
  villageId: number;
  fullName: string;
  designation: string;
  mobileNumber: string;
  email: string;
  termStartDate: string | null;
  termEndDate: string | null;
};

export type VillageOfficialStatusRequest = { active: boolean };

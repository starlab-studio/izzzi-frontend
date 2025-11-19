import { httpClientPrivate } from "@/lib/axios/clients";
import ApiRoutes from "@/constants/routes";

export type TrialInfo = {
  isActive: boolean;
  endDate?: string;
  message?: string;
};

export const DashboardService = {
  // Get trial info
  getTrialInfo: async (): Promise<TrialInfo> => {
    try {
      // const response = await httpClientPrivate.get(ApiRoutes.DASHBOARD_TRIAL_INFO);
      // return response.data;
      
      // TODO: Implement in backend - GET /dashboard/trial-info
      console.log("getTrialInfo");
      return {
        isActive: true,
        endDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30).toISOString(),
        message: "Trial info",
      };
    } catch (error) {
      console.error(`Error fetching trial info: ${error}`);
      throw error;
    }
  },
};
